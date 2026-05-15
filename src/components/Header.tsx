import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { globalStyles } from '../../assets/styles/globalStyles';
import { useNavigation } from '@react-navigation/native';

type Props = {
  title: string;
  subtitle: string;
  showRightButton?: boolean;
};

export default function Header({ title, subtitle, showRightButton }: Props) {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.goBack()}
      >
        <Image source={require('../../assets/icons/arrow_left_black.png')} />
      </TouchableOpacity>
      <View>
        <Text
          style={[
            globalStyles.h1,
            globalStyles.textCenter,
            globalStyles.textBlack,
          ]}
        >
          {title}
        </Text>
        <Text style={[globalStyles.textCenter, globalStyles.textGrey]}>
          {subtitle}
        </Text>
      </View>

      <TouchableOpacity>
        {showRightButton && (
          <Image source={require('../../assets/icons/menu.png')} />
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...globalStyles.flexRow,
    ...globalStyles.itemsCenter,
    ...globalStyles.justifyBetween,
    padding: 24,
  },
  button: {
    width: 24,
    height: 24,
  },
});
