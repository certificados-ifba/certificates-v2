import { ComponentType } from 'react'
import {
  FiAward,
  FiBriefcase,
  FiBook,
  FiBookOpen,
  FiCalendar,
  FiClipboard,
  FiCode,
  FiCompass,
  FiCpu,
  FiDatabase,
  FiEye,
  FiFilm,
  FiFlag,
  FiGlobe,
  FiHeart,
  FiHome,
  FiLayout,
  FiMessageCircle,
  FiMessageSquare,
  FiMic,
  FiMonitor,
  FiMusic,
  FiPenTool,
  FiPackage,
  FiRefreshCw,
  FiStar,
  FiTag,
  FiTarget,
  FiTerminal,
  FiTool,
  FiUserCheck,
  FiUsers,
  FiZap
} from 'react-icons/fi'

/**
 * Ícones dos tipos de certificação. Mesma lista do seletor do painel
 * (web/src/components/tipoSelectorModal/iconMap.ts): ao incluir um ícone lá,
 * incluir aqui também.
 */
const ICON_MAP: Record<string, ComponentType<{ size?: number }>> = {
  FiAward,
  FiBriefcase,
  FiBook,
  FiBookOpen,
  FiCalendar,
  FiClipboard,
  FiCode,
  FiCompass,
  FiCpu,
  FiDatabase,
  FiEye,
  FiFilm,
  FiFlag,
  FiGlobe,
  FiHeart,
  FiHome,
  FiLayout,
  FiMessageCircle,
  FiMessageSquare,
  FiMic,
  FiMonitor,
  FiMusic,
  FiPenTool,
  FiPackage,
  FiRefreshCw,
  FiStar,
  FiTag,
  FiTarget,
  FiTerminal,
  FiTool,
  FiUserCheck,
  FiUsers,
  FiZap
}

export const getCertificationTypeIcon = (
  name?: string
): ComponentType<{ size?: number }> => (name && ICON_MAP[name]) || FiTag
