# SwasthX Design System

A modern, high-trust, life-critical emergency response design system built for accessibility, speed, and clarity under pressure.

## 🎨 Color Palette

### Primary Colors
- **Emergency Red**: `#E63946` - Used for critical actions, SOS buttons, and urgent alerts
- **Medical Blue**: `#1D4ED8` - Primary action color, navigation, and medical-related elements
- **Success Green**: `#10B981` - Positive status, completed actions, and safe states
- **Warning Amber**: `#F59E0B` - Caution states, pending actions, and attention needed

### Neutral Colors
- **Background**: `#F8FAFC` (light), `#0F172A` (dark mode)
- **Surface**: `#FFFFFF` (light), `#1E293B` (dark mode)
- **Text**: Slate scale from `#1E293B` to `#64748B`

### Usage Guidelines
- **Emergency Red**: Use sparingly for critical actions only (SOS, cancel, danger)
- **Medical Blue**: Primary CTAs, navigation, and trusted medical interactions
- **Success Green**: Confirmation messages, safe states, completed processes
- **Warning Amber**: Pending states, attention required, non-critical alerts

## 📐 Typography

### Font Family
- **Primary**: Inter (with system fallbacks)
- **Display**: Inter (for headings and large text)

### Font Sizes
- **Emergency XL**: 2.5rem - Large emergency headings
- **Emergency 2XL**: 3rem - Critical alerts
- **Emergency 3XL**: 3.75rem - Hero emergency text
- **Base**: 1rem - Body text
- **Large**: 1.125rem - Emphasized text
- **Small**: 0.875rem - Supporting text
- **XSmall**: 0.75rem - Labels and captions

### Typography Best Practices
- Use larger fonts for emergency-critical information
- Maintain high contrast ratios (WCAG AA compliant)
- Use bold weights for critical actions only
- Keep line heights generous for readability under stress

## 🎯 Component Library

### Core Components

#### Button
```jsx
import { Button } from './components/ui/Button';

<Button variant="emergency" size="xl">
  Emergency Action
</Button>

<Button variant="medical" size="lg">
  Medical Action
</Button>
```

**Variants**: `primary`, `emergency`, `secondary`, `outline`, `ghost`, `success`, `danger`, `medical`
**Sizes**: `sm`, `md`, `lg`, `xl`, `icon`, `emergency`

#### Card
```jsx
import { Card, CardHeader, CardTitle, CardContent } from './components/ui/Card';

<Card emergency hover>
  <CardHeader>
    <CardTitle>Emergency Alert</CardTitle>
  </CardHeader>
  <CardContent>
    Critical information here
  </CardContent>
</Card>
```

**Props**: `emergency` (adds red border), `hover` (adds hover effect), `glass` (glassmorphism)

#### Badge
```jsx
import { Badge, StatusBadge } from './components/ui/Badge';

<Badge variant="emergency" pulse>
  Critical
</Badge>

<StatusBadge status="ambulance_assigned" />
```

**Variants**: `default`, `primary`, `emergency`, `success`, `warning`, `info`

### Emergency-Specific Components

#### SOSButton
```jsx
import { SOSButton } from './components/ui/SOSButton';

<SOSButton
  variant="primary"
  size="xl"
  onActivate={() => handleEmergency()}
  isActive={hasActiveEmergency}
/>
```

**Props**: `variant` (primary/secondary), `size` (lg/xl/full), `onActivate`, `isActive`

**Features**:
- Shockwave animation on press
- Heartbeat pulse when active
- Large touch targets for emergency use
- ARIA labels for accessibility

#### VoiceIndicator
```jsx
import { VoiceIndicator, VoiceCommandButton } from './components/ui/VoiceIndicator';

<VoiceIndicator isActive={true} isListening={false} />

<VoiceCommandButton
  isActive={voiceActive}
  onClick={() => setVoiceActive(!voiceActive)}
/>
```

#### EmergencyCard
```jsx
import { EmergencyCard, EmergencyStatsCard } from './components/ui/EmergencyCard';

<EmergencyCard
  id="EMG-001"
  type="medical"
  status="pending"
  location="123 Main St"
  time="2 mins ago"
  severity="critical"
  patientInfo="John Doe, Age 45"
  onClick={() => handleCardClick()}
/>

<EmergencyStatsCard
  title="Active Emergencies"
  value="12"
  change={5}
  icon={Activity}
  color="emergency"
/>
```

#### ECGLoader
```jsx
import { ECGLoader, PulseLoader, ShockwaveEffect } from './components/ui/ECGLoader';

<ECGLoader size="xl" color="medical" />

<PulseLoader size="sm" />

<ShockwaveEffect />
```

**Props**:
- `size`: `sm`, `md`, `lg`, `xl`
- `color`: `medical`, `emergency`, `success`, `warning`

**Features**:
- ECG heartbeat waveform animation
- Pulse loader for typing indicators
- Shockwave effect for SOS activation
- Smooth, medical-grade animations

## ♿ Accessibility Features

### Keyboard Navigation
- All interactive elements are keyboard accessible
- Focus indicators use emergency red for high visibility
- Tab order follows logical flow
- Skip links available for screen readers

### Screen Reader Support
- ARIA labels on all interactive elements
- Live regions for dynamic content updates
- Semantic HTML structure
- Alt text on all images

### High Contrast Mode
- All text meets WCAG AA contrast requirements
- Emergency elements use maximum contrast
- Dark mode optimized for low-light emergency situations

### Touch Targets
- Minimum 48x48px touch targets (WCAG 2.1 compliant)
- Emergency buttons use 56x56px minimum
- Spacing between interactive elements

### Voice Support
- Voice command indicators show listening state
- Voice command button for hands-free operation
- Audio feedback for critical actions

## 🌙 Dark Mode

### Implementation
- Dark mode uses class-based toggle
- Optimized for night emergency situations
- Maintains high contrast ratios
- Reduces eye strain during extended use

### Dark Mode Colors
- Background: `#0F172A`
- Surface: `#1E293B`
- Text: Light slate scale
- Emergency colors maintain vibrancy

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

### Mobile-First Approach
- Bottom navigation for mobile
- Floating SOS button on mobile
- Touch-optimized interactions
- Simplified layouts on small screens

## 🎬 Motion Design System

### Signature Animations

#### Emergency Animations
- **SOS Pulse**: 2s ease-in-out infinite for SOS buttons
- **Heartbeat**: Medical-grade heartbeat animation for ECG loaders
- **Shockwave**: Radial expansion effect for SOS activation
- **Status Pulse**: For active emergency indicators
- **Shimmer**: For loading states

#### Navigation Animations
- **Slide In**: For page transitions (300ms)
- **Fade In**: For content appearance (200ms)
- **Scale Up**: For modal appearances (200ms)

#### Interactive Animations
- **Hover Scale**: 1.05 scale for buttons and cards
- **Press Scale**: 0.95 scale for tap feedback
- **Route Flow**: Animated path for ambulance tracking
- **Typing Indicator**: Pulse animation for chat states

#### Glow Effects
- **Emergency Glow**: Red glow for critical elements
- **Medical Glow**: Blue glow for medical actions
- **Success Glow**: Green glow for completed states

### Animation Principles
- Fast, purposeful animations (200ms default)
- No animations for critical emergency actions
- Subtle motion for non-critical UI
- Respect prefers-reduced-motion
- Hardware-accelerated transforms for performance

### Animation Implementation
```jsx
import { motion } from 'framer-motion';

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.3 }}
>
  Content
</motion.div>

<motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Interactive Button
</motion.button>
```

## 🚀 Performance

### Optimization
- Minimal CSS bundle size
- Hardware-accelerated animations
- Lazy loading of non-critical components
- Optimized for slow connections (emergency scenarios)

## 📖 Usage Examples

### Creating an Emergency Alert
```jsx
<Card emergency className="mb-4">
  <CardContent>
    <div className="flex items-center gap-3">
      <AlertTriangle className="w-6 h-6 text-emergency-500" />
      <div>
        <p className="font-bold text-lg">Critical Alert</p>
        <p className="text-slate-600">Emergency in progress</p>
      </div>
    </div>
  </CardContent>
</Card>
```

### Building a Stats Dashboard
```jsx
<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
  <EmergencyStatsCard
    title="Active Emergencies"
    value="12"
    change={5}
    icon={Activity}
    color="emergency"
  />
  <EmergencyStatsCard
    title="Ambulances Available"
    value="8"
    change={-2}
    icon={Ambulance}
    color="medical"
  />
  <EmergencyStatsCard
    title="Response Time"
    value="4.2m"
    change={-10}
    icon={Clock}
    color="success"
  />
</div>
```

### Implementing SOS Activation
```jsx
<SOSButton
  variant="primary"
  size="xl"
  onActivate={() => handleEmergency()}
  isActive={hasActiveEmergency}
/>
```

### Building Emergency Chat
```jsx
<Card className="flex-1 flex flex-col">
  <div className="flex-1 overflow-y-auto p-4 space-y-4">
    {messages.map((msg) => (
      <motion.div
        key={msg.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn('flex', msg.sender === 'user' ? 'justify-end' : 'justify-start')}
      >
        <div className={cn(
          'max-w-[80%] px-4 py-3 rounded-2xl',
          msg.sender === 'user' ? 'bg-medical-500 text-white' : 'bg-slate-100'
        )}>
          {msg.text}
        </div>
      </motion.div>
    ))}
  </div>
</Card>
```

### Creating QR Medical ID
```jsx
<Card className="overflow-hidden">
  <div className="gradient-emergency p-6 text-center text-white">
    <Shield className="w-8 h-8 mx-auto mb-2" />
    <p className="text-sm opacity-80">SwasthX Medical ID</p>
    <h2 className="text-2xl font-bold mt-1">{user?.full_name}</h2>
  </div>
  <CardContent className="text-center pt-8">
    <div className="inline-block p-4 bg-white rounded-2xl">
      <QRCodeSVG value={qrData} size={180} level="H" />
    </div>
  </CardContent>
</Card>
```

## 🔧 Customization

### Adding New Colors
Edit `tailwind.config.js`:
```js
colors: {
  yourColor: {
    DEFAULT: '#HEX',
    50: '#lightest',
    // ... full scale
  }
}
```

### Creating New Components
Follow the pattern:
1. Use existing color tokens
2. Include accessibility props
3. Add dark mode support
4. Include ARIA labels
5. Test with keyboard navigation

## 🧪 Testing

### Accessibility Testing
- Run axe DevTools for accessibility audits
- Test with screen readers (NVDA, VoiceOver)
- Verify keyboard navigation
- Check color contrast ratios

### Cross-Browser Testing
- Chrome, Firefox, Safari, Edge
- iOS Safari, Chrome Mobile
- Android Chrome, Firefox

## 📞 Support

For design system questions or issues, refer to:
- Component documentation in source files
- Tailwind CSS documentation
- WCAG 2.1 guidelines
- Material Design accessibility guidelines

---

**Design Philosophy**: Every design decision prioritizes speed, clarity, and accessibility in emergency situations. When in doubt, choose the option that helps someone act quickly and correctly under pressure.
