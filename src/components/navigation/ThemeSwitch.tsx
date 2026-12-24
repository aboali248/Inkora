import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { useLang } from '@/contexts/LanguageContext';
import { cn } from '@/utils/cn';

export function ThemeSwitch({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLang();
  const isDark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`${t('nav.theme')}: ${isDark ? t('nav.themeLight') : t('nav.themeDark')}`}
      title={isDark ? t('nav.themeLight') : t('nav.themeDark')}
      className={cn(
        'relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl border border-line bg-surface text-muted transition hover:text-primary',
        className,
      )}
    >
      <Sun className={cn('absolute size-[18px] transition duration-500', isDark ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0')} aria-hidden />
      <Moon className={cn('absolute size-[18px] transition duration-500', isDark ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100')} aria-hidden />
    </button>
  );
}
