/** React Bits "Stepper" -> React Native (indikator langkah dengan connector beranimasi) */
import { Fragment, useEffect } from 'react';
import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { colors } from '@/constants/theme';
import AppText from '@/components/ui/AppText';

function Dot({ index, current, label }: { index: number; current: number; label: string }) {
  const done = index < current;
  const active = index === current;
  const s = useSharedValue(1);
  useEffect(() => {
    s.value = withSpring(active ? 1.15 : 1, { damping: 12 });
  }, [active, s]);
  const anim = useAnimatedStyle(() => ({ transform: [{ scale: s.value }] }));

  return (
    <View style={{ width: 52, alignItems: 'center', gap: 6 }}>
      <Animated.View style={anim}>
        {done || active ? (
          <View style={{ width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: done ? colors.surfaceHigh : colors.primary, borderWidth: done ? 1 : 0, borderColor: colors.glassBorder }}>
            {done ? <Ionicons name="checkmark" size={17} color={colors.primary} /> : <AppText variant="label" color="#16110E">{index + 1}</AppText>}
          </View>
        ) : (
          <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: colors.surfaceAlt, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' }}>
            <AppText variant="label" color={colors.textDim}>{index + 1}</AppText>
          </View>
        )}
      </Animated.View>
      <AppText variant="tiny" color={active ? colors.text : colors.textDim} numberOfLines={1}>{label}</AppText>
    </View>
  );
}

function Connector({ active }: { active: boolean }) {
  const p = useSharedValue(0);
  useEffect(() => {
    p.value = withTiming(active ? 1 : 0, { duration: 350 });
  }, [active, p]);
  const fill = useAnimatedStyle(() => ({ width: `${p.value * 100}%` }));
  return (
    <View style={{ flex: 1, height: 3, borderRadius: 2, backgroundColor: colors.border, marginTop: 14, overflow: 'hidden' }}>
      <Animated.View style={[{ height: '100%', backgroundColor: colors.primary }, fill]} />
    </View>
  );
}

export default function Stepper({ steps, current }: { steps: string[]; current: number }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'center' }}>
      {steps.map((label, i) => (
        <Fragment key={label}>
          <Dot index={i} current={current} label={label} />
          {i < steps.length - 1 && <Connector active={i < current} />}
        </Fragment>
      ))}
    </View>
  );
}
