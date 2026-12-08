import { SymbolView, type SFSymbol, type SymbolWeight } from 'expo-symbols'
import {
  Calendar,
  CaretDown,
  CaretLeft,
  CaretRight,
  CaretUp,
  CheckCircle,
  ForkKnife,
  MapPin,
  QrCode,
  SealCheck,
  User,
  type IconProps,
} from 'phosphor-react-native'

// SF Symbols on iOS; Phosphor stand-ins where SF Symbols do not exist (Android).
const FALLBACKS: Partial<Record<SFSymbol, React.ComponentType<IconProps>>> = {
  'chevron.right': CaretRight,
  'chevron.left': CaretLeft,
  'chevron.down': CaretDown,
  'chevron.up': CaretUp,
  calendar: Calendar,
  'fork.knife': ForkKnife,
  'mappin.and.ellipse': MapPin,
  'qrcode.viewfinder': QrCode,
  'checkmark.seal.fill': SealCheck,
  'checkmark.circle.fill': CheckCircle,
  'person.crop.circle.fill': User,
  'seal.fill': SealCheck,
}

type IconName = keyof typeof FALLBACKS

type IconComponentProps = {
  name: IconName
  size: number
  color: string
  weight?: SymbolWeight
}

export function Icon({ name, size, color, weight = 'regular' }: IconComponentProps) {
  const Fallback = FALLBACKS[name] ?? CaretRight
  return (
    <SymbolView
      name={name}
      size={size}
      tintColor={color}
      weight={weight}
      fallback={<Fallback size={size} color={color} />}
    />
  )
}

export type { IconName }
