import { Image, StyleSheet, Text, TextInput, View } from 'react-native';
import { globalStyles } from '../../assets/styles/globalStyles';
import { colors } from '../../assets/styles/colors';

type Props = {
  icon?: any;
  label?: string;
  placeholder: string;
};

export default function InputText({ icon, label, placeholder }: Props) {
  return (
    <>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={styles.searchContainer}>
        {icon && <Image source={icon} style={styles.iconContainer} />}
        <TextInput placeholder={placeholder} style={styles.searchInput} />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  searchContainer: {
    ...globalStyles.flexRow,
    ...globalStyles.itemsCenter,
    ...globalStyles.cornerXL,
    borderWidth: 1,
    borderColor: colors.greyContainer,
    paddingHorizontal: 20,
    paddingVertical: 4,
  },
  iconContainer: {
    width: 24,
    height: 24,
  },
  searchInput: {
    marginLeft: 20,
  },
  label: {
    ...globalStyles.h4,
    ...globalStyles.textBlack,
    marginTop: 16,
    marginBottom: 4,
  },
});
