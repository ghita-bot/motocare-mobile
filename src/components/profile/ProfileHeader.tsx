import { View } from 'react-native';
import { colors } from '@/constants/theme';
import type { User } from '@/types';
import { formatDate } from '@/utils/format';
import Avatar from '@/components/ui/Avatar';
import AppText from '@/components/ui/AppText';

export default function ProfileHeader({ user }: { user: User }) {
  return (
    <View style={{ alignItems: 'center', gap: 6, paddingVertical: 24 }}>
      <Avatar name={user.name} size={88} />
      <AppText variant="h1" style={{ marginTop: 8 }}>{user.name}</AppText>
      <AppText variant="body" color={colors.textMuted}>{user.email}</AppText>
      <AppText variant="caption" color={colors.textDim}>Member sejak {formatDate(user.memberSince)}</AppText>
    </View>
  );
}
