import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'react-native-linear-gradient'; // or react-native-linear-gradient

const UserAvatar = ({
  username,
  size = 40,
  style = 'initials', // 'initials', 'colored', 'gradient'
  textStyle = {},
  containerStyle = {},
}) => {
  // Generate initials from username
  const getInitials = name => {
    if (!name) return '?';
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Generate consistent color from username
  const getColorFromUsername = name => {
    if (!name) return '#6B7280';

    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }

    const colors = [
      '#EF4444',
      '#F97316',
      '#F59E0B',
      '#EAB308',
      '#84CC16',
      '#22C55E',
      '#10B981',
      '#14B8A6',
      '#06B6D4',
      '#0EA5E9',
      '#3B82F6',
      '#6366F1',
      '#8B5CF6',
      '#A855F7',
      '#D946EF',
      '#EC4899',
    ];

    return colors[Math.abs(hash) % colors.length];
  };

  // Generate gradient colors
  const getGradientColors = name => {
    if (!name) return ['#6B7280', '#9CA3AF'];

    const color1 = getColorFromUsername(name);
    const color2 = getColorFromUsername(name + 'gradient');
    return [color1, color2];
  };

  const initials = getInitials(username);

  const baseContainerStyle = {
    width: size,
    height: size,
    borderRadius: size / 2,
    justifyContent: 'center',
    alignItems: 'center',
    ...containerStyle,
  };

  const baseTextStyle = {
    fontSize: size * 0.4,
    fontWeight: '600',
    color: 'white',
    ...textStyle,
  };

  // Render based on style
  const renderAvatar = () => {
    switch (style) {
      case 'colored':
        return (
          <View
            style={[
              baseContainerStyle,
              { backgroundColor: getColorFromUsername(username) },
            ]}
          >
            <Text style={baseTextStyle}>{initials}</Text>
          </View>
        );

      case 'gradient':
        const [color1, color2] = getGradientColors(username);
        return (
          <LinearGradient
            colors={[color1, color2]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={baseContainerStyle}
          >
            <Text style={baseTextStyle}>{initials}</Text>
          </LinearGradient>
        );

      default: // 'initials'
        return (
          <View style={[baseContainerStyle, { backgroundColor: '#6B7280' }]}>
            <Text style={baseTextStyle}>{initials}</Text>
          </View>
        );
    }
  };

  return renderAvatar();
};

// Demo component showing different avatar styles
const AvatarDemo = () => {
  const usernames = [
    'John Doe',
    'Sarah Smith',
    'alex_jones',
    'mary.wilson',
    'CodeMaster99',
    'jane',
    'developer123',
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Username Avatar Generator</Text>

      {/* Size variations */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Different Sizes</Text>
        <View style={styles.row}>
          <UserAvatar username="John Doe" size={32} style="colored" />
          <UserAvatar username="John Doe" size={48} style="colored" />
          <UserAvatar username="John Doe" size={64} style="colored" />
          <UserAvatar username="John Doe" size={80} style="colored" />
        </View>
      </View>

      {/* Style variations */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Different Styles</Text>
        <View style={styles.styleRow}>
          <View style={styles.styleItem}>
            <UserAvatar username="Sarah Smith" size={60} style="initials" />
            <Text style={styles.styleLabel}>Initials</Text>
          </View>
          <View style={styles.styleItem}>
            <UserAvatar username="Sarah Smith" size={60} style="colored" />
            <Text style={styles.styleLabel}>Colored</Text>
          </View>
          <View style={styles.styleItem}>
            <UserAvatar username="Sarah Smith" size={60} style="gradient" />
            <Text style={styles.styleLabel}>Gradient</Text>
          </View>
        </View>
      </View>

      {/* Multiple users */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Multiple Users (Colored Style)</Text>
        <View style={styles.grid}>
          {usernames.map((username, index) => (
            <View key={index} style={styles.gridItem}>
              <UserAvatar username={username} size={56} style="colored" />
              <Text style={styles.username} numberOfLines={1}>
                {username}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#1F2937',
    textAlign: 'center',
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    color: '#374151',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  styleRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  styleItem: {
    alignItems: 'center',
  },
  styleLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 8,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '22%',
    alignItems: 'center',
    marginBottom: 15,
  },
  username: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 8,
    textAlign: 'center',
  },
});

export default UserAvatar;
