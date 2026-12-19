import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:launch_at_startup/launch_at_startup.dart';
import '../../../app/theme.dart';
import '../../../core/constants/app_constants.dart';
import '../../../core/constants/city_data.dart';
import '../../../core/constants/prayer_constants.dart';
import '../../../core/localization/app_language.dart';
import '../../../core/localization/localization_extension.dart';
import '../../../core/providers/gaming_provider.dart';
import '../../../core/providers/prayer_heatmap_provider.dart';
import '../../../core/providers/settings_provider.dart';
import '../../../core/services/desktop_service.dart';
import '../../../core/services/location_service.dart';
import '../../../core/services/storage_service.dart';
import '../../../core/widgets/app_logo_widget.dart';

class SettingsScreen extends ConsumerWidget {
  const SettingsScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final calcMethod = ref.watch(calculationMethodProvider);
    final asrMethod = ref.watch(asrMethodProvider);
    final protectionLevel = ref.watch(protectionLevelProvider);
    final currentTheme = ref.watch(effectiveThemeProvider);
    final manualTheme = ref.watch(gamingThemeProvider);
    final themeMode = ref.watch(themeModeProvider);
    final jumuahMode = ref.watch(jumuahModeProvider);
    final fajrMode = ref.watch(fajrModeProvider);
    final is24Hour = ref.watch(timeFormatIs24HourProvider);
    final minimizeToTray = ref.watch(desktopMinimizeToTrayProvider);
    final launchOnStartup = ref.watch(desktopLaunchOnStartupProvider);
    final userGames = ref.watch(userGamesProvider);
    final currentLanguage = ref.watch(appLanguageProvider);
    final city = StorageService.cityName;
    final country = StorageService.countryName;

    return Scaffold(
      body: SafeArea(
        child: CustomScrollView(
          slivers: [
            SliverToBoxAdapter(
              child: Padding(
                padding: const EdgeInsets.fromLTRB(20, 16, 20, 0),
                child: Row(
                  children: [
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            ref.tr('settings_title'),
                            style: const TextStyle(
                              fontSize: 28,
                              fontWeight: FontWeight.w800,
                              letterSpacing: -0.5,
                            ),
                          ),
                          const SizedBox(height: 4),
                          Text(
                            ref.tr('settings_subtitle'),
                            style: const TextStyle(
                              color: AppColors.textMuted,
                              fontSize: 13,
                            ),
                          ),
                        ],
                      ),
                    ),
                    AppLogoWidget(
                      size: 34,
                      gamingTheme: currentTheme,
                      showGlow: false,
                    ),
                  ],
                ),
              ),
            ),

            SliverPadding(
              padding: const EdgeInsets.fromLTRB(20, 20, 20, 28),
              sliver: SliverList(
                delegate: SliverChildListDelegate([
                  // LANGUAGE
                  _SettingsSection(
                    title: ref.tr('section_language'),
                    children: [
                      _SettingsTile(
                        icon: Icons.language_rounded,
                        title: ref.tr('setting_app_language'),
                        subtitle: '${currentLanguage.flag} ${currentLanguage.nativeName} (${currentLanguage.englishName})',
                        onTap: () => _showLanguagePicker(context, ref),
                      ),
                    ],
                  ),
                  const SizedBox(height: 20),

                  // LOCATION
                  _SettingsSection(
                    title: ref.tr('section_location'),
                    children: [
                      _SettingsTile(
                        icon: Icons.location_on_rounded,
                        title: (country.isNotEmpty && !city.toLowerCase().contains(country.toLowerCase()))
                            ? '$city, $country'
                            : city,
                        subtitle: StorageService.latitude != null && StorageService.longitude != null
                            ? '${ref.tr('coordinates_label')}: ${StorageService.latitude!.toStringAsFixed(2)}, ${StorageService.longitude!.toStringAsFixed(2)}'
                            : ref.tr('location_configured'),
                        trailing: TextButton(
                          onPressed: () => _showLocationOptions(context, ref),
                          child: Text(ref.tr('change')),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 20),

                  // PRAYER CALCULATION & MADHHAB
                  _SettingsSection(
                    title: ref.tr('section_calculation'),
                    children: [
                      _SettingsTile(
                        icon: Icons.calculate_rounded,
                        title: ref.tr('setting_calculation_method'),
                        subtitle: calcMethod.getLocalizedName(context),
                        onTap: () => _showMethodPicker(context, ref),
                      ),
                      const Divider(height: 1, indent: 50),
                      _SettingsTile(
                        icon: Icons.access_time_rounded,
                        title: ref.tr('setting_asr_calculation'),
                        subtitle: asrMethod.getLocalizedName(context),
                        onTap: () => _showAsrPicker(context, ref),
                      ),
                    ],
                  ),
                  const SizedBox(height: 20),

                  // TIME DISPLAY & FORMAT
                  _SettingsSection(
                    title: ref.tr('section_time_display'),
                    children: [
                      _SettingsTile(
                        icon: Icons.schedule_rounded,
                        title: ref.tr('setting_time_format'),
                        subtitle: is24Hour
                            ? ref.tr('time_format_24')
                            : ref.tr('time_format_12'),
                        trailing: Container(
                          padding: const EdgeInsets.all(3),
                          decoration: BoxDecoration(
                            color: currentTheme.surfaceHighlight.withValues(alpha: 0.45),
                            borderRadius: BorderRadius.circular(10),
                            border: Border.all(
                              color: currentTheme.borderColor.withValues(alpha: 0.5),
                              width: 1,
                            ),
                          ),
                          child: Row(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              _TimeFormatSegment(
                                label: '12h',
                                selected: !is24Hour,
                                accentColor: currentTheme.primaryAccent,
                                selectedTextColor: currentTheme.buttonTextColor,
                                unselectedTextColor: currentTheme.textMuted,
                                onTap: () => ref
                                    .read(timeFormatIs24HourProvider.notifier)
                                    .set24Hour(false),
                              ),
                              _TimeFormatSegment(
                                label: '24h',
                                selected: is24Hour,
                                accentColor: currentTheme.primaryAccent,
                                selectedTextColor: currentTheme.buttonTextColor,
                                unselectedTextColor: currentTheme.textMuted,
                                onTap: () => ref
                                    .read(timeFormatIs24HourProvider.notifier)
                                    .set24Hour(true),
                              ),
                            ],
                          ),
                        ),
                        onTap: () {
                          ref
                              .read(timeFormatIs24HourProvider.notifier)
                              .toggle();
                        },
                      ),
                    ],
                  ),
                  const SizedBox(height: 20),

                  // PRAYER PROTECTION & SAFETY BUFFER
                  _SettingsSection(
                    title: ref.tr('section_protection'),
                    children: [
                      _SettingsTile(
                        icon: Icons.shield_rounded,
                        title: ref.tr('setting_safety_margin'),
                        subtitle: '${protectionLevel.getLocalizedLabel(context)} (${protectionLevel.getLocalizedBadge(context)})',
                        trailing: Container(
                          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                          decoration: BoxDecoration(
                            color: currentTheme.primaryAccent.withValues(alpha: 0.15),
                            borderRadius: BorderRadius.circular(6),
                          ),
                          child: Text(
                            '${protectionLevel.bufferMinutes}${ref.tr('min')}',
                            style: TextStyle(
                              fontSize: 12,
                              fontWeight: FontWeight.w700,
                              color: currentTheme.primaryAccent,
                            ),
                          ),
                        ),
                        onTap: () => _showProtectionPicker(context, ref),
                      ),
                    ],
                  ),
                  const SizedBox(height: 20),

                  // MY GAMES & ACTIVITIES
                  _SettingsSection(
                    title: '${ref.tr('section_games')} (${userGames.where((g) => g.isSelected).length} ${ref.tr('active_count')})',
                    children: [
                      _SettingsTile(
                        icon: Icons.sports_esports_rounded,
                        title: ref.tr('setting_configure_games'),
                        subtitle: ref.tr('setting_configure_games_sub'),
                        trailing: const Icon(Icons.chevron_right_rounded, color: AppColors.textMuted),
                        onTap: () => context.push('/games'),
                      ),
                    ],
                  ),
                  const SizedBox(height: 20),

                  // THEME & VISUAL IDENTITY
                  _SettingsSection(
                    title: ref.tr('section_themes'),
                    children: [
                      _SettingsTile(
                        icon: Icons.auto_mode_rounded,
                        title: ref.tr('setting_theme_mode'),
                        subtitle: themeMode.getLocalizedDesc(context),
                        trailing: Container(
                          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                          decoration: BoxDecoration(
                            color: currentTheme.primaryAccent.withValues(alpha: 0.15),
                            borderRadius: BorderRadius.circular(6),
                          ),
                          child: Text(
                            themeMode.getLocalizedLabel(context),
                            style: TextStyle(
                              fontSize: 11,
                              fontWeight: FontWeight.w700,
                              color: currentTheme.primaryAccent,
                            ),
                          ),
                        ),
                        onTap: () => _showThemeModePicker(context, ref),
                      ),
                      const Divider(height: 1, indent: 50),
                      _SettingsTile(
                        icon: Icons.palette_rounded,
                        title: manualTheme.displayName,
                        subtitle: '${manualTheme.tagline} • ${manualTheme.isLight ? 'Light' : 'Dark'}',
                        trailing: Container(
                          width: 24,
                          height: 24,
                          decoration: BoxDecoration(
                            color: manualTheme.primaryAccent,
                            shape: BoxShape.circle,
                            border: Border.all(color: Colors.white.withValues(alpha: 0.4), width: 1.5),
                          ),
                        ),
                        onTap: () => _showThemePicker(context, ref),
                      ),
                    ],
                  ),
                  const SizedBox(height: 20),

                  // SPECIAL MODES
                  _SettingsSection(
                    title: ref.tr('section_special_modes'),
                    children: [
                      _SettingsToggle(
                        icon: Icons.event_rounded,
                        title: ref.tr('setting_jumuah_mode'),
                        subtitle: ref.tr('setting_jumuah_sub'),
                        value: jumuahMode,
                        onChanged: (_) => ref.read(jumuahModeProvider.notifier).toggle(),
                      ),
                      const Divider(height: 1, indent: 50),
                      _SettingsToggle(
                        icon: Icons.dark_mode_rounded,
                        title: ref.tr('setting_fajr_mode'),
                        subtitle: ref.tr('setting_fajr_sub'),
                        value: fajrMode,
                        onChanged: (_) => ref.read(fajrModeProvider.notifier).toggle(),
                      ),
                    ],
                  ),
                  const SizedBox(height: 20),

                  // WIZARD & SETUP
                  _SettingsSection(
                    title: ref.tr('section_wizard'),
                    children: [
                      _SettingsTile(
                        icon: Icons.restart_alt_rounded,
                        title: ref.tr('setting_restart_wizard'),
                        subtitle: ref.tr('setting_restart_wizard_sub'),
                        onTap: () => context.go('/onboarding'),
                      ),
                    ],
                  ),

                  // WINDOWS DESKTOP SETTINGS
                  if (DesktopService.isDesktop) ...[
                    _SettingsSection(
                      title: ref.tr('section_desktop'),
                      children: [
                        _SettingsTile(
                          icon: Icons.window_rounded,
                          title: ref.tr('setting_minimize_tray'),
                          subtitle: ref.tr('setting_minimize_tray_sub'),
                          trailing: Switch.adaptive(
                            value: minimizeToTray,
                            activeThumbColor: currentTheme.buttonTextColor,
                            activeTrackColor: currentTheme.primaryAccent,
                            inactiveTrackColor: currentTheme.surfaceHighlight
                                .withValues(alpha: 0.6),
                            inactiveThumbColor: currentTheme.textMuted,
                            trackOutlineColor:
                                WidgetStateProperty.resolveWith((states) =>
                                    states.contains(WidgetState.selected)
                                        ? Colors.transparent
                                        : currentTheme.borderColor
                                            .withValues(alpha: 0.5)),
                            trackOutlineWidth: WidgetStateProperty.all(1.0),
                            onChanged: (val) => ref
                                .read(desktopMinimizeToTrayProvider.notifier)
                                .setMinimize(val),
                          ),
                        ),
                        const Divider(height: 1, indent: 50),
                        _SettingsTile(
                          icon: Icons.power_settings_new_rounded,
                          title: ref.tr('setting_launch_startup'),
                          subtitle: ref.tr('setting_launch_startup_sub'),
                          trailing: Switch.adaptive(
                            value: launchOnStartup,
                            activeThumbColor: currentTheme.buttonTextColor,
                            activeTrackColor: currentTheme.primaryAccent,
                            inactiveTrackColor: currentTheme.surfaceHighlight
                                .withValues(alpha: 0.6),
                            inactiveThumbColor: currentTheme.textMuted,
                            trackOutlineColor:
                                WidgetStateProperty.resolveWith((states) =>
                                    states.contains(WidgetState.selected)
                                        ? Colors.transparent
                                        : currentTheme.borderColor
                                            .withValues(alpha: 0.5)),
                            trackOutlineWidth: WidgetStateProperty.all(1.0),
                            onChanged: (val) async {
                              ref
                                  .read(desktopLaunchOnStartupProvider.notifier)
                                  .setLaunch(val);
                              try {
                                if (val) {
                                  await launchAtStartup.enable();
                                } else {
                                  await launchAtStartup.disable();
                                }
                              } catch (_) {}
                            },
                          ),
                        ),
                      ],
                    ),
                  ],

                  // DATA MANAGEMENT
                  _SettingsSection(
                    title: ref.tr('section_data'),
                    children: [
                      _SettingsTile(
                        icon: Icons.cleaning_services_rounded,
                        title: ref.tr('setting_clear_history'),
                        subtitle: ref.tr('setting_clear_history_sub'),
                        titleColor: const Color(0xFFEF4444),
                        iconColor: const Color(0xFFEF4444),
                        onTap: () => _confirmResetData(context, ref),
                      ),
                      const Divider(height: 1, indent: 50),
                      _SettingsTile(
                        icon: Icons.science_outlined,
                        title: ref.tr('setting_load_demo'),
                        subtitle: ref.tr('setting_load_demo_sub'),
                        onTap: () async {
                          await ref.read(prayerConsistencyProvider.notifier).loadDemoHistory();
                          if (context.mounted) {
                            ScaffoldMessenger.of(context).showSnackBar(
                              SnackBar(content: Text(ref.tr('demo_loaded_msg'))),
                            );
                          }
                        },
                      ),
                    ],
                  ),
                  const SizedBox(height: 20),

                  // ABOUT PRAY THEN PLAY
                  _SettingsSection(
                    title: ref.tr('section_about'),
                    children: [
                      _SettingsTile(
                        icon: Icons.info_outline_rounded,
                        title: AppConstants.appName,
                        subtitle: 'v${AppConstants.version} • ${ref.tr('about_subtitle')}',
                        trailing: const Icon(Icons.arrow_forward_ios_rounded, size: 14),
                        onTap: () => context.go('/about'),
                      ),
                    ],
                  ),
                ]),
              ),
            ),
          ],
        ),
      ),
    );
  }

  void _showLanguagePicker(BuildContext context, WidgetRef ref) {
    final theme = Theme.of(context);

    showDialog(
      context: context,
      useRootNavigator: true,
      barrierDismissible: true,
      builder: (ctx) => Consumer(
        builder: (ctx, ref, _) {
          final activeLang = ref.watch(appLanguageProvider);
          final primary = theme.primaryColor;

          return Dialog(
            backgroundColor: theme.colorScheme.surface,
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(20),
              side: BorderSide(
                color: theme.dividerTheme.color ?? AppColors.surfaceHighlight,
              ),
            ),
            child: Container(
              width: 440,
              constraints: BoxConstraints(
                maxHeight: MediaQuery.of(ctx).size.height * 0.8,
              ),
              padding: const EdgeInsets.fromLTRB(20, 18, 20, 22),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Icon(Icons.language_rounded, size: 24, color: primary),
                      const SizedBox(width: 10),
                      Expanded(
                        child: Text(
                          ref.tr('select_language_title'),
                          style: const TextStyle(
                            fontSize: 17,
                            fontWeight: FontWeight.w800,
                          ),
                        ),
                      ),
                      IconButton(
                        icon: const Icon(Icons.close_rounded, size: 20),
                        onPressed: () => Navigator.of(ctx, rootNavigator: true).pop(),
                      ),
                    ],
                  ),
                  const SizedBox(height: 4),
                  Text(
                    ref.tr('setting_language_subtitle'),
                    style: const TextStyle(fontSize: 12, color: AppColors.textMuted),
                  ),
                  const SizedBox(height: 14),
                  Flexible(
                    child: ListView.separated(
                      shrinkWrap: true,
                      itemCount: AppLanguage.values.length,
                      separatorBuilder: (_, __) => const SizedBox(height: 8),
                      itemBuilder: (context, index) {
                        final lang = AppLanguage.values[index];
                        final isSelected = lang == activeLang;

                        return Material(
                          color: Colors.transparent,
                          child: InkWell(
                            onTap: () {
                              ref.read(appLanguageProvider.notifier).setLanguage(lang);
                              Navigator.of(ctx, rootNavigator: true).pop();
                            },
                            borderRadius: BorderRadius.circular(12),
                            child: Ink(
                              padding: const EdgeInsets.symmetric(
                                horizontal: 14,
                                vertical: 11,
                              ),
                              decoration: BoxDecoration(
                                color: isSelected
                                    ? primary.withValues(alpha: 0.14)
                                    : theme.colorScheme.surface,
                                borderRadius: BorderRadius.circular(12),
                                border: Border.all(
                                  color: isSelected
                                      ? primary
                                      : theme.dividerTheme.color ??
                                          AppColors.surfaceHighlight,
                                  width: isSelected ? 1.8 : 1,
                                ),
                              ),
                              child: Row(
                                children: [
                                  Text(
                                    lang.flag,
                                    style: const TextStyle(fontSize: 22),
                                  ),
                                  const SizedBox(width: 12),
                                  Expanded(
                                    child: Column(
                                      crossAxisAlignment: CrossAxisAlignment.start,
                                      children: [
                                        Text(
                                          lang.nativeName,
                                          style: TextStyle(
                                            fontSize: 14.5,
                                            fontWeight: FontWeight.w700,
                                            color: isSelected
                                                ? primary
                                                : theme.textTheme.bodyMedium?.color,
                                          ),
                                        ),
                                        Text(
                                          lang.englishName,
                                          style: const TextStyle(
                                            fontSize: 11.5,
                                            color: AppColors.textMuted,
                                          ),
                                        ),
                                      ],
                                    ),
                                  ),
                                  if (isSelected)
                                    Icon(
                                      Icons.check_circle_rounded,
                                      color: primary,
                                      size: 20,
                                    ),
                                ],
                              ),
                            ),
                          ),
                        );
                      },
                    ),
                  ),
                ],
              ),
            ),
          );
        },
      ),
    );
  }

  void _confirmResetData(BuildContext context, WidgetRef ref) {
    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Text(ref.tr('reset_confirm_title')),
        content: Text(
          ref.tr('reset_confirm_body'),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(ctx),
            child: Text(ref.tr('cancel')),
          ),
          ElevatedButton(
            style: ElevatedButton.styleFrom(
              backgroundColor: const Color(0xFFEF4444),
              foregroundColor: Colors.white,
            ),
            onPressed: () async {
              Navigator.pop(ctx);
              await ref.read(prayerConsistencyProvider.notifier).resetHistory();
              if (context.mounted) {
                ScaffoldMessenger.of(context).showSnackBar(
                  SnackBar(content: Text(ref.tr('history_reset_msg'))),
                );
              }
            },
            child: Text(ref.tr('reset_confirm_btn')),
          ),
        ],
      ),
    );
  }

  void _showThemeModePicker(BuildContext context, WidgetRef ref) {
    showModalBottomSheet(
      context: context,
      backgroundColor: Theme.of(context).colorScheme.surface,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(20)),
      ),
      builder: (ctx) => Material(
        color: Colors.transparent,
        child: Padding(
          padding: const EdgeInsets.fromLTRB(20, 16, 20, 24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Center(
                child: Container(
                  width: 40,
                  height: 4,
                  decoration: BoxDecoration(
                    color: Theme.of(context).dividerTheme.color ?? AppColors.surfaceHighlight,
                    borderRadius: BorderRadius.circular(2),
                  ),
                ),
              ),
              const SizedBox(height: 16),
              Text(ref.tr('setting_theme_mode'), style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w700)),
              const SizedBox(height: 14),
              ...ThemeModeOption.values.map((mode) {
                final isSelected = ref.watch(themeModeProvider) == mode;
                return ListTile(
                  contentPadding: const EdgeInsets.symmetric(horizontal: 4, vertical: 2),
                  title: Text(
                    mode.getLocalizedLabel(context),
                    style: TextStyle(
                      fontWeight: isSelected ? FontWeight.w700 : FontWeight.w500,
                      color: isSelected ? Theme.of(context).primaryColor : Theme.of(context).colorScheme.onSurface,
                    ),
                  ),
                  subtitle: Text(
                    mode.getLocalizedDesc(context),
                    style: TextStyle(
                      fontSize: 12,
                      color: Theme.of(context).textTheme.bodySmall?.color ?? AppColors.textMuted,
                    ),
                  ),
                  trailing: isSelected
                      ? Icon(Icons.check_circle_rounded, color: Theme.of(context).primaryColor, size: 20)
                      : null,
                  onTap: () {
                    ref.read(themeModeProvider.notifier).setMode(mode);
                    Navigator.pop(ctx);
                  },
                );
              }),
            ],
          ),
        ),
      ),
    );
  }

  void _showThemePicker(BuildContext context, WidgetRef ref) {
    int filterIndex = 0; // 0: All, 1: Dark, 2: Light, 3: Special

    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Theme.of(context).colorScheme.surface,
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(20))),
      builder: (ctx) => StatefulBuilder(
        builder: (ctx, setModalState) {
          final filteredThemes = AppGamingTheme.orderedThemes.where((t) {
            if (filterIndex == 1) return !t.isLight && t != AppGamingTheme.oled;
            if (filterIndex == 2) return t.isLight;
            if (filterIndex == 3) return t == AppGamingTheme.tactical || t == AppGamingTheme.oled;
            return true;
          }).toList();

          return Material(
            color: Colors.transparent,
            child: Container(
              height: MediaQuery.of(ctx).size.height * 0.85,
              padding: const EdgeInsets.fromLTRB(20, 16, 20, 20),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Center(
                    child: Container(
                      width: 40,
                      height: 4,
                      decoration: BoxDecoration(
                        color: Theme.of(context).dividerTheme.color ?? AppColors.surfaceHighlight,
                        borderRadius: BorderRadius.circular(2),
                      ),
                    ),
                  ),
                  const SizedBox(height: 16),
                  Row(
                    children: [
                      Text(ref.tr('theme_identities_title'), style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w800)),
                      const Spacer(),
                      IconButton(
                        icon: const Icon(Icons.close_rounded, size: 20),
                        onPressed: () => Navigator.pop(ctx),
                      ),
                    ],
                  ),
                  const SizedBox(height: 4),
                  Text(
                    ref.tr('theme_identities_sub'),
                    style: const TextStyle(fontSize: 12, color: AppColors.textMuted),
                  ),
                  const SizedBox(height: 12),

                  // Filter Chips
                  SingleChildScrollView(
                    scrollDirection: Axis.horizontal,
                    child: Row(
                      children: [
                        _buildFilterChip(ref.tr('theme_filter_all'), filterIndex == 0, () => setModalState(() => filterIndex = 0), context),
                        const SizedBox(width: 8),
                        _buildFilterChip(ref.tr('theme_filter_dark'), filterIndex == 1, () => setModalState(() => filterIndex = 1), context),
                        const SizedBox(width: 8),
                        _buildFilterChip(ref.tr('theme_filter_light'), filterIndex == 2, () => setModalState(() => filterIndex = 2), context),
                        const SizedBox(width: 8),
                        _buildFilterChip(ref.tr('theme_filter_special'), filterIndex == 3, () => setModalState(() => filterIndex = 3), context),
                      ],
                    ),
                  ),
                  const SizedBox(height: 14),

                  Expanded(
                    child: ListView.separated(
                      itemCount: filteredThemes.length,
                      separatorBuilder: (_, __) => const SizedBox(height: 12),
                      itemBuilder: (context, index) {
                        final theme = filteredThemes[index];
                        final isSelected = ref.watch(gamingThemeProvider) == theme;
                        return _ThemeMiniPreviewCard(
                          theme: theme,
                          isSelected: isSelected,
                          onTap: () {
                            ref.read(gamingThemeProvider.notifier).setTheme(theme);
                            Navigator.pop(ctx);
                          },
                        );
                      },
                    ),
                  ),
                ],
              ),
            ),
          );
        },
      ),
    );
  }

  static Widget _buildFilterChip(String label, bool isSelected, VoidCallback onTap, BuildContext context) {
    final primary = Theme.of(context).primaryColor;
    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
        decoration: BoxDecoration(
          color: isSelected ? primary.withValues(alpha: 0.15) : Theme.of(context).colorScheme.surface,
          borderRadius: BorderRadius.circular(8),
          border: Border.all(
            color: isSelected ? primary : Theme.of(context).dividerTheme.color ?? AppColors.surfaceHighlight,
          ),
        ),
        child: Text(
          label,
          style: TextStyle(
            fontSize: 11,
            fontWeight: isSelected ? FontWeight.w700 : FontWeight.w500,
            color: isSelected ? primary : Theme.of(context).textTheme.bodySmall?.color,
          ),
        ),
      ),
    );
  }

  void _showLocationOptions(BuildContext context, WidgetRef ref) {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Theme.of(context).colorScheme.surface,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(20)),
      ),
      builder: (ctx) => Material(
        color: Colors.transparent,
        child: Padding(
          padding: const EdgeInsets.fromLTRB(20, 16, 20, 24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Center(
                child: Container(
                  width: 40,
                  height: 4,
                  decoration: BoxDecoration(
                    color: Theme.of(context).dividerTheme.color ?? AppColors.surfaceHighlight,
                    borderRadius: BorderRadius.circular(2),
                  ),
                ),
              ),
              const SizedBox(height: 16),
              Text(ref.tr('change_prayer_location'), style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w700)),
              const SizedBox(height: 16),
              ListTile(
                contentPadding: const EdgeInsets.symmetric(horizontal: 4),
                leading: Icon(Icons.my_location_rounded, color: Theme.of(context).primaryColor),
                title: Text(ref.tr('use_gps_location')),
                onTap: () async {
                  Navigator.pop(ctx);
                  try {
                    final pos = await LocationService.getCurrentPosition();
                    if (pos != null) {
                      final loc = await LocationService.getCityAndCountry(pos.latitude, pos.longitude);
                      final cityName = loc['city'] ?? '';
                      final countryName = loc['country'] ?? '';
                      await StorageService.setLocation(pos.latitude, pos.longitude, cityName, country: countryName);
                      final displayCity = (countryName.isNotEmpty && !cityName.toLowerCase().contains(countryName.toLowerCase()))
                          ? '$cityName, $countryName'
                          : cityName;
                      if (context.mounted) {
                        ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(ref.trFormat('location_updated_format', {'city': displayCity}))));
                      }
                    } else {
                      final ipLoc = await LocationService.fetchIpLocation();
                      if (ipLoc != null) {
                        await StorageService.setLocation(
                          ipLoc['latitude'] as double,
                          ipLoc['longitude'] as double,
                          ipLoc['city'] as String,
                          country: ipLoc['country'] as String,
                        );
                        if (context.mounted) {
                          ScaffoldMessenger.of(context).showSnackBar(
                            SnackBar(content: Text(ref.trFormat('location_updated_pc_format', {'city': ipLoc['city']}))),
                          );
                        }
                      } else {
                        if (context.mounted) {
                          ScaffoldMessenger.of(context).showSnackBar(
                            SnackBar(content: Text(ref.tr('gps_not_detected_settings'))),
                          );
                        }
                      }
                    }
                  } catch (e) {
                    if (context.mounted) {
                      ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(ref.trFormat('location_error_format', {'error': e.toString()}))));
                    }
                  }
                },
              ),
              ListTile(
                contentPadding: const EdgeInsets.symmetric(horizontal: 4),
                leading: Icon(Icons.search_rounded, color: Theme.of(context).primaryColor),
                title: Text(ref.tr('search_city_database')),
                onTap: () {
                  Navigator.pop(ctx);
                  _showCitySearch(context, ref);
                },
              ),
            ],
          ),
        ),
      ),
    );
  }

  void _showCitySearch(BuildContext context, WidgetRef ref) {
    List<CityInfo> filtered = CityDatabase.popularCities;

    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Theme.of(context).colorScheme.surface,
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(20))),
      builder: (ctx) => StatefulBuilder(
        builder: (ctx, setModalState) => Material(
          color: Colors.transparent,
          child: Container(
            height: MediaQuery.of(ctx).size.height * 0.75,
            padding: const EdgeInsets.fromLTRB(20, 16, 20, 20),
            child: Column(
              children: [
                Center(
                  child: Container(
                    width: 40,
                    height: 4,
                    decoration: BoxDecoration(
                      color: Theme.of(context).dividerTheme.color ?? AppColors.surfaceHighlight,
                      borderRadius: BorderRadius.circular(2),
                    ),
                  ),
                ),
                const SizedBox(height: 16),
                Row(
                  children: [
                    Text(ref.tr('search_city_database'), style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w700)),
                    const Spacer(),
                    IconButton(
                      icon: const Icon(Icons.close_rounded, size: 20),
                      onPressed: () => Navigator.pop(ctx),
                    ),
                  ],
                ),
                const SizedBox(height: 10),
                TextField(
                  autofocus: true,
                  decoration: InputDecoration(hintText: ref.tr('search_city_hint'), prefixIcon: const Icon(Icons.search_rounded)),
                  onChanged: (q) {
                    setModalState(() {
                      filtered = CityDatabase.search(q);
                    });
                  },
                ),
                const SizedBox(height: 12),
                Expanded(
                  child: ListView.builder(
                    itemCount: filtered.length,
                    itemBuilder: (context, index) {
                      final c = filtered[index];
                      return ListTile(
                        title: Text(c.name),
                        subtitle: Text(c.country),
                        onTap: () async {
                          await StorageService.setLocation(c.latitude, c.longitude, c.name, country: c.country);
                          if (ctx.mounted) {
                            Navigator.pop(ctx);
                          }
                        },
                      );
                    },
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  void _showMethodPicker(BuildContext context, WidgetRef ref) {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Theme.of(context).colorScheme.surface,
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(20))),
      builder: (ctx) => Material(
        color: Colors.transparent,
        child: Container(
          height: MediaQuery.of(ctx).size.height * 0.75,
          padding: const EdgeInsets.fromLTRB(20, 16, 20, 20),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Center(
                child: Container(
                  width: 40,
                  height: 4,
                  decoration: BoxDecoration(
                    color: Theme.of(context).dividerTheme.color ?? AppColors.surfaceHighlight,
                    borderRadius: BorderRadius.circular(2),
                  ),
                ),
              ),
              const SizedBox(height: 16),
              Row(
                children: [
                  Text(ref.tr('setting_calculation_method'), style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w700)),
                  const Spacer(),
                  IconButton(
                    icon: const Icon(Icons.close_rounded, size: 20),
                    onPressed: () => Navigator.pop(ctx),
                  ),
                ],
              ),
              const SizedBox(height: 10),
              Expanded(
                child: ListView.separated(
                  itemCount: CalculationMethodType.values.length,
                  separatorBuilder: (_, __) => Divider(
                      height: 1,
                      color: Theme.of(context).dividerTheme.color ?? AppColors.surfaceHighlight),
                  itemBuilder: (context, index) {
                    final method = CalculationMethodType.values[index];
                    final isSelected = ref.watch(calculationMethodProvider) == method;
                    return ListTile(
                      contentPadding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                      title: Text(
                        method.getLocalizedName(context),
                        style: TextStyle(
                          fontSize: 14,
                          fontWeight: isSelected ? FontWeight.w700 : FontWeight.w400,
                          color: isSelected ? Theme.of(context).primaryColor : Theme.of(context).colorScheme.onSurface,
                        ),
                      ),
                      trailing: isSelected
                          ? Icon(Icons.check_circle_rounded, color: Theme.of(context).primaryColor, size: 20)
                          : null,
                      onTap: () {
                        ref.read(calculationMethodProvider.notifier).setMethod(method);
                        Navigator.pop(ctx);
                      },
                    );
                  },
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  void _showAsrPicker(BuildContext context, WidgetRef ref) {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Theme.of(context).colorScheme.surface,
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(20))),
      builder: (ctx) => Material(
        color: Colors.transparent,
        child: Padding(
          padding: const EdgeInsets.fromLTRB(20, 16, 20, 24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Center(
                child: Container(
                  width: 40,
                  height: 4,
                  decoration: BoxDecoration(
                    color: Theme.of(context).dividerTheme.color ?? AppColors.surfaceHighlight,
                    borderRadius: BorderRadius.circular(2),
                  ),
                ),
              ),
              const SizedBox(height: 16),
              Text(ref.tr('asr_madhhab_title'), style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w700)),
              const SizedBox(height: 14),
              ...AsrMethodType.values.map((m) {
                final isSelected = ref.watch(asrMethodProvider) == m;
                return ListTile(
                  contentPadding: const EdgeInsets.symmetric(horizontal: 4, vertical: 2),
                  title: Text(
                    m.getLocalizedName(context),
                    style: TextStyle(
                      fontSize: 14,
                      fontWeight: isSelected ? FontWeight.w700 : FontWeight.w400,
                      color: isSelected ? Theme.of(context).primaryColor : Theme.of(context).colorScheme.onSurface,
                    ),
                  ),
                  subtitle: Text(m.getLocalizedDesc(context),
                      style: TextStyle(
                          fontSize: 12,
                          color: Theme.of(context).textTheme.bodySmall?.color ?? AppColors.textMuted)),
                  trailing: isSelected
                      ? Icon(Icons.check_circle_rounded, color: Theme.of(context).primaryColor, size: 20)
                      : null,
                  onTap: () {
                    ref.read(asrMethodProvider.notifier).setMethod(m);
                    Navigator.pop(ctx);
                  },
                );
              }),
            ],
          ),
        ),
      ),
    );
  }

  void _showProtectionPicker(BuildContext context, WidgetRef ref) {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Theme.of(context).colorScheme.surface,
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(20))),
      builder: (ctx) => Material(
        color: Colors.transparent,
        child: Padding(
          padding: const EdgeInsets.fromLTRB(20, 16, 20, 24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Center(
                child: Container(
                  width: 40,
                  height: 4,
                  decoration: BoxDecoration(
                    color: Theme.of(context).dividerTheme.color ?? AppColors.surfaceHighlight,
                    borderRadius: BorderRadius.circular(2),
                  ),
                ),
              ),
              const SizedBox(height: 16),
              Text(ref.tr('safety_margin_title'), style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w700)),
              const SizedBox(height: 14),
              ...ProtectionLevel.values.map((level) {
                final isSelected = ref.watch(protectionLevelProvider) == level;
                return ListTile(
                  contentPadding: const EdgeInsets.symmetric(horizontal: 4, vertical: 2),
                  title: Text(
                    '${level.getLocalizedLabel(context)} (${level.getLocalizedBadge(context)})',
                    style: TextStyle(
                      fontWeight: isSelected ? FontWeight.w700 : FontWeight.w400,
                      color: isSelected ? Theme.of(context).primaryColor : Theme.of(context).colorScheme.onSurface,
                    ),
                  ),
                  subtitle: Text(level.getLocalizedDesc(context),
                      style: TextStyle(
                          fontSize: 12,
                          color: Theme.of(context).textTheme.bodySmall?.color ?? AppColors.textMuted)),
                  trailing: isSelected
                      ? Icon(Icons.check_circle_rounded, color: Theme.of(context).primaryColor, size: 20)
                      : null,
                  onTap: () {
                    ref.read(protectionLevelProvider.notifier).setLevel(level);
                    Navigator.pop(ctx);
                  },
                );
              }),
            ],
          ),
        ),
      ),
    );
  }
}

class _ThemeMiniPreviewCard extends StatelessWidget {
  final AppGamingTheme theme;
  final bool isSelected;
  final VoidCallback onTap;

  const _ThemeMiniPreviewCard({
    required this.theme,
    required this.isSelected,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 200),
        padding: const EdgeInsets.all(12),
        decoration: BoxDecoration(
          color: theme.background,
          borderRadius: BorderRadius.circular(14),
          border: Border.all(
            color: isSelected ? theme.primaryAccent : theme.borderColor,
            width: isSelected ? 2 : 1,
          ),
          boxShadow: isSelected
              ? [
                  BoxShadow(
                    color: theme.primaryAccent.withValues(alpha: theme.isLight ? 0.15 : 0.25),
                    blurRadius: 12,
                    spreadRadius: 1,
                  ),
                ]
              : null,
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Top Row: Name, Badge, Selector
            Row(
              children: [
                Text(
                  theme.displayName,
                  style: TextStyle(
                    fontSize: 15,
                    fontWeight: FontWeight.w800,
                    color: isSelected ? theme.primaryAccent : theme.textPrimary,
                  ),
                ),
                const SizedBox(width: 8),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                  decoration: BoxDecoration(
                    color: theme.isLight
                        ? const Color(0xFF2563EB).withValues(alpha: 0.12)
                        : Colors.purple.withValues(alpha: 0.15),
                    borderRadius: BorderRadius.circular(4),
                  ),
                  child: Text(
                    theme.isLight ? 'LIGHT' : (theme == AppGamingTheme.oled ? 'OLED' : 'DARK'),
                    style: TextStyle(
                      fontSize: 9,
                      fontWeight: FontWeight.w800,
                      color: theme.isLight ? const Color(0xFF2563EB) : Colors.purpleAccent,
                      letterSpacing: 0.5,
                    ),
                  ),
                ),
                const Spacer(),
                if (isSelected)
                  Container(
                    padding: const EdgeInsets.all(3),
                    decoration: BoxDecoration(
                      color: theme.primaryAccent,
                      shape: BoxShape.circle,
                    ),
                    child: Icon(Icons.check_rounded, size: 13, color: theme.buttonTextColor),
                  ),
              ],
            ),
            const SizedBox(height: 2),
            Text(
              '${theme.tagline} — ${theme.description}',
              style: TextStyle(fontSize: 11, color: theme.textMuted),
            ),
            const SizedBox(height: 10),

            // Live Simulated Mini Dashboard Preview Card
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
              decoration: BoxDecoration(
                color: theme.surface,
                borderRadius: BorderRadius.circular(10),
                border: Border.all(color: theme.borderColor),
              ),
              child: Row(
                children: [
                  Container(
                    width: 28,
                    height: 28,
                    decoration: BoxDecoration(
                      color: theme.primaryAccent.withValues(alpha: 0.15),
                      borderRadius: BorderRadius.circular(6),
                    ),
                    child: Icon(Icons.schedule_rounded, size: 16, color: theme.primaryAccent),
                  ),
                  const SizedBox(width: 10),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          children: [
                            Text(
                              'ASR • 4:18 PM',
                              style: TextStyle(
                                fontSize: 11,
                                fontWeight: FontWeight.w700,
                                color: theme.textPrimary,
                              ),
                            ),
                            const Spacer(),
                            Text(
                              '42m remaining',
                              style: TextStyle(
                                fontSize: 10,
                                fontWeight: FontWeight.w600,
                                color: theme.primaryAccent,
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 4),
                        // Mini Safe Window Progress Bar
                        ClipRRect(
                          borderRadius: BorderRadius.circular(2),
                          child: Container(
                            height: 3,
                            color: theme.surfaceElevated,
                            child: FractionallySizedBox(
                              alignment: Alignment.centerLeft,
                              widthFactor: 0.7,
                              child: Container(color: theme.tokens.semanticSuccess),
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _SettingsSection extends StatelessWidget {
  final String title;
  final List<Widget> children;

  const _SettingsSection({required this.title, required this.children});

  @override
  Widget build(BuildContext context) {
    final surface = Theme.of(context).colorScheme.surface;
    final border = Theme.of(context).dividerTheme.color ?? AppColors.surfaceHighlight;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          title,
          style: const TextStyle(
            fontSize: 11,
            fontWeight: FontWeight.w800,
            color: AppColors.textMuted,
            letterSpacing: 1.2,
          ),
        ),
        const SizedBox(height: 8),
        Material(
          color: surface,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(14),
            side: BorderSide(color: border),
          ),
          clipBehavior: Clip.antiAlias,
          child: Column(children: children),
        ),
      ],
    );
  }
}

class _SettingsTile extends StatelessWidget {
  final IconData icon;
  final String title;
  final String subtitle;
  final Widget? trailing;
  final VoidCallback? onTap;
  final Color? titleColor;
  final Color? iconColor;

  const _SettingsTile({
    required this.icon,
    required this.title,
    required this.subtitle,
    this.trailing,
    this.onTap,
    this.titleColor,
    this.iconColor,
  });

  @override
  Widget build(BuildContext context) {
    final effectiveIconColor = iconColor ?? Theme.of(context).primaryColor;
    final textPrim = titleColor ?? Theme.of(context).colorScheme.onSurface;
    final textSec = Theme.of(context).textTheme.bodySmall?.color ?? AppColors.textMuted;

    return ListTile(
      onTap: onTap,
      leading: Container(
        width: 36,
        height: 36,
        decoration: BoxDecoration(
          color: effectiveIconColor.withValues(alpha: 0.12),
          borderRadius: BorderRadius.circular(10),
        ),
        child: Icon(icon, color: effectiveIconColor, size: 18),
      ),
      title: Text(title, style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700, color: textPrim)),
      subtitle: Text(subtitle, style: TextStyle(fontSize: 12, color: textSec)),
      trailing: trailing ?? (onTap != null ? Icon(Icons.chevron_right_rounded, color: textSec, size: 20) : null),
    );
  }
}

class _SettingsToggle extends StatelessWidget {
  final IconData icon;
  final String title;
  final String subtitle;
  final bool value;
  final ValueChanged<bool> onChanged;

  const _SettingsToggle({
    required this.icon,
    required this.title,
    required this.subtitle,
    required this.value,
    required this.onChanged,
  });

  @override
  Widget build(BuildContext context) {
    return ListTile(
      leading: Container(
        width: 36,
        height: 36,
        decoration: BoxDecoration(
          color: Theme.of(context).primaryColor.withValues(alpha: 0.12),
          borderRadius: BorderRadius.circular(10),
        ),
        child: Icon(icon, color: Theme.of(context).primaryColor, size: 18),
      ),
      title: Text(title, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700)),
      subtitle: Text(subtitle, style: const TextStyle(fontSize: 12, color: AppColors.textMuted)),
      trailing: Switch(
        value: value,
        onChanged: onChanged,
      ),
    );
  }
}

class _TimeFormatSegment extends StatelessWidget {
  final String label;
  final bool selected;
  final Color accentColor;
  final Color selectedTextColor;
  final Color unselectedTextColor;
  final VoidCallback onTap;

  const _TimeFormatSegment({
    required this.label,
    required this.selected,
    required this.accentColor,
    required this.selectedTextColor,
    required this.unselectedTextColor,
    required this.onTap,
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      behavior: HitTestBehavior.opaque,
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 180),
        curve: Curves.easeOutCubic,
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 7),
        decoration: BoxDecoration(
          color: selected ? accentColor : Colors.transparent,
          borderRadius: BorderRadius.circular(7),
        ),
        child: Text(
          label,
          style: TextStyle(
            fontSize: 12,
            fontWeight: FontWeight.w800,
            color: selected ? selectedTextColor : unselectedTextColor,
          ),
        ),
      ),
    );
  }
}
