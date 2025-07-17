import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { responsiveWidth } from 'react-native-responsive-dimensions';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { CustomButtonProps } from '../../types/Props';
const BUTTON_HEIGHT = 45;
const BORDER_RADIUS = 8;
const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  backgroundColor,
  icon,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={[styles.button, { shadowColor: backgroundColor }]}
      onPress={onPress}
    >
      <View style={[styles.slant, { backgroundColor }]}>
        <Text style={styles.buttonText}>{title}</Text>
        {icon && (
          <Icon name={icon} size={18} color="#fff" style={styles.icon} />
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    height: BUTTON_HEIGHT,
    width: responsiveWidth(50),
    borderRadius: BORDER_RADIUS,
    overflow: 'hidden',
    backgroundColor: 'transparent',
    elevation: 2,
    shadowOpacity: 0.18,
    shadowRadius: 3,
    shadowOffset: { width: 2, height: 2 },
    margin: 10,
  },
  slant: {
    flexDirection: 'row',
    alignItems: 'center',
    height: BUTTON_HEIGHT,
    width: responsiveWidth(40),
    justifyContent: 'center',
    borderTopLeftRadius: BORDER_RADIUS,
    borderBottomLeftRadius: BORDER_RADIUS,
    transform: [{ skewX: '-15deg' }],
  },
  rest: {
    width: '25%',
    height: BUTTON_HEIGHT,
    backgroundColor: '#fff',
    borderTopRightRadius: BORDER_RADIUS,
    borderBottomRightRadius: BORDER_RADIUS,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '500',
    letterSpacing: 1,
    fontSize: 15,
    transform: [{ skewX: '15deg' }],
  },
  icon: {
    marginLeft: 8,
    transform: [{ skewX: '15deg' }],
  },
});

export default CustomButton;
