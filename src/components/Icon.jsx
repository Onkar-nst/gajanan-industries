import {
  Target, Zap, Handshake, Star, Scale, BadgeCheck, Lightbulb, Users, HeartHandshake, Leaf,
  Cog, Flame, Layers, Disc3, Thermometer, Microscope, Wrench, Truck, Crosshair, ShieldCheck,
  Gauge, Car, Plane, Shield, Cpu, Stethoscope, Tractor, ClipboardCheck, Headset, Clock,
  RefreshCw, Infinity as InfinityIcon, Megaphone, Mail, Rocket, FileText, Briefcase, Award,
} from 'lucide-react'

const map = {
  Target, Zap, Handshake, Star, Scale, BadgeCheck, Lightbulb, Users, HeartHandshake, Leaf,
  Cog, Flame, Layers, Disc3, Thermometer, Microscope, Wrench, Truck, Crosshair, ShieldCheck,
  Gauge, Car, Plane, Shield, Cpu, Stethoscope, Tractor, ClipboardCheck, Headset, Clock,
  RefreshCw, Infinity: InfinityIcon, Megaphone, Mail, Rocket, FileText, Briefcase, Award,
}

export default function Icon({ name, size = 24, strokeWidth = 1.6, ...rest }) {
  const C = map[name] || Cog
  return <C size={size} strokeWidth={strokeWidth} aria-hidden="true" {...rest} />
}
