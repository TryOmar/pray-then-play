import {
  Client,
  GatewayIntentBits,
  PermissionFlagsBits,
  PermissionsBitField,
} from 'discord.js';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { config } from '../config.js';

dotenv.config();

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function syncRoles(guild) {
  console.log('\n======================================================');
  console.log(`[ROLES] Syncing clean roles for: ${guild.name} (${guild.id})`);
  console.log('======================================================\n');

  let rolesDeleted = 0;
  let rolesCreated = 0;
  let rolesUpdated = 0;

  const allowedRoleNames = config.roles.map((r) => r.name.toLowerCase());

  // 1. Cleanup Obsolete Roles
  console.log('[1/3] Checking for obsolete roles...');
  for (const role of guild.roles.cache.values()) {
    if (role.name === '@everyone' || role.managed) continue;

    const isObsolete = !allowedRoleNames.includes(role.name.toLowerCase());
    if (isObsolete && (role.name.includes('//') || role.name.startsWith('@'))) {
      try {
        console.log(`  - Deleting obsolete role: "${role.name}"`);
        await role.delete('Clean role restructuring');
        rolesDeleted++;
        await delay(350);
      } catch (err) {
        console.error(`  ! Could not delete role "${role.name}":`, err.message);
      }
    }
  }

  // 2. Sync Clean Roles
  console.log('\n[2/3] Syncing Clean Roles (No Emojis)...');

  for (const roleDef of config.roles) {
    let existingRole = guild.roles.cache.find(
      (r) => r.name.toLowerCase() === roleDef.name.toLowerCase()
    );

    const perms = (roleDef.permissions || []).map(
      (p) => PermissionFlagsBits[p] || PermissionsBitField.Flags[p]
    );

    if (!existingRole) {
      try {
        existingRole = await guild.roles.create({
          name: roleDef.name,
          color: roleDef.color || '#99AAB5',
          hoist: !!roleDef.hoist,
          permissions: perms,
          mentionable: !!roleDef.mentionable,
          reason: 'Pray Then Play Clean Role Architecture',
        });
        console.log(`  + Created Role: "${roleDef.name}" (${roleDef.color})`);
        rolesCreated++;
        await delay(350);
      } catch (err) {
        console.error(`  - Failed to create role "${roleDef.name}":`, err.message);
      }
    } else {
      try {
        await existingRole.edit({
          color: roleDef.color || '#99AAB5',
          hoist: !!roleDef.hoist,
          permissions: perms,
        });
        console.log(`  * Updated/Verified Role: "${roleDef.name}"`);
        rolesUpdated++;
        await delay(150);
      } catch (e) {
        console.log(`  * Exists: "${roleDef.name}"`);
      }
    }
  }

  // 3. Set Proper Role Positions (Hierarchy)
  console.log('\n[3/3] Setting Role Hierarchy Positions...');
  try {
    const myHighestRole = guild.members.me?.roles.highest;
    const maxPos = (myHighestRole?.position || guild.roles.cache.size) - 1;

    // Ordered top-to-bottom as in config.roles
    const rolePositionUpdates = [];
    let currentPos = maxPos;

    for (const roleDef of config.roles) {
      const role = guild.roles.cache.find(
        (r) => r.name.toLowerCase() === roleDef.name.toLowerCase()
      );
      if (role && role.id !== guild.id && !role.managed && currentPos > 0) {
        rolePositionUpdates.push({ role: role.id, position: currentPos });
        currentPos--;
      }
    }

    if (rolePositionUpdates.length > 0) {
      await guild.roles.setPositions(rolePositionUpdates);
      console.log('  * Role positions successfully ordered (Founder on top).');
    }
  } catch (posErr) {
    console.warn('  ! Position adjustment note:', posErr.message);
  }

  console.log(`\n[SUCCESS] Role Sync Complete! Deleted: ${rolesDeleted}, Created: ${rolesCreated}, Verified: ${rolesUpdated}\n`);
  return { rolesDeleted, rolesCreated, rolesUpdated };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const client = new Client({ intents: [GatewayIntentBits.Guilds] });

  client.once('ready', async () => {
    console.log(`[Client] Logged in as ${client.user.tag}`);
    const guild = client.guilds.cache.get(process.env.GUILD_ID);
    if (!guild) {
      console.error(`Could not find Guild ID: ${process.env.GUILD_ID}`);
      process.exit(1);
    }

    try {
      await syncRoles(guild);
      process.exit(0);
    } catch (err) {
      console.error('Error during role sync:', err);
      process.exit(1);
    }
  });

  client.login(process.env.DISCORD_TOKEN);
}