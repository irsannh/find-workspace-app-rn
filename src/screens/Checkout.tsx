import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Header from '../components/Header';
import { colors } from '../../assets/styles/colors';
import CardDetail from '../components/CardDetail';
import { globalStyles } from '../../assets/styles/globalStyles';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

type CheckoutScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Checkout'
>;

function RenderCheckoutDetail({ onPress }: { onPress: () => void }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Booking Confirmation</Text>
      <CardDetail onPress={onPress} />
    </View>
  );
}

function RenderCheckoutData() {
  const checkoutData = [
    {
      label: 'Price per day',
      value: '$500',
      isBold: true,
      isPrimary: false,
    },
    {
      label: 'Total days',
      value: '18 days',
      isBold: false,
      isPrimary: false,
    },
    {
      label: 'Date',
      value: '22 January 2023',
      isBold: false,
      isPrimary: false,
    },
    {
      label: 'End',
      value: '2 February 2023',
      isBold: false,
      isPrimary: false,
    },
    {
      label: 'Tax 15%',
      value: '$890',
      isBold: true,
      isPrimary: false,
    },
    {
      label: 'Insurance',
      value: '$20.000',
      isBold: true,
      isPrimary: false,
    },
    {
      label: 'Grand total',
      value: '$2,899,000',
      isBold: true,
      isPrimary: true,
    },
  ];

  const borderBottom = {
    borderBottomWidth: 1,
    borderColor: colors.greyContainer,
  };

  return (
    <View style={styles.section}>
      {checkoutData.map((checkout, i) => {
        const isLast = i === checkoutData?.length - 1;
        return (
          <View key={i} style={[styles.checkoutItem, !isLast && borderBottom]}>
            <Text style={globalStyles.textBlack}>{checkout.label}</Text>
            <Text
              style={[
                checkout.isPrimary
                  ? globalStyles.textPrimary
                  : globalStyles.textBlack,
                checkout.isBold && globalStyles.font700,
              ]}
            >
              {checkout.value}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

function RenderPaymentMethod() {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Payment</Text>
      <View style={styles.paymentContainer}>
        <TouchableOpacity style={styles.paymentButton}>
          <Image source={require('../../assets/icons/wallet_2.png')} />
          {/* <Text style={globalStyles.textBlack}>My Wallet</Text> */}
        </TouchableOpacity>
        <TouchableOpacity style={styles.paymentButton}>
          <Image source={require('../../assets/icons/mastercard.png')} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

function RenderProceedPayment({ onPress }: { onPress: () => void }) {
  return (
    <View style={styles.section}>
      <TouchableOpacity style={styles.proceedButton} onPress={onPress}>
        <Text style={[globalStyles.h4, globalStyles.textWhite]}>Pay Now</Text>
        <Image
          style={styles.icon}
          source={require('../../assets/icons/pay.png')}
        />
      </TouchableOpacity>
    </View>
  );
}

export default function Checkout() {
  const navigation = useNavigation<CheckoutScreenNavigationProp>();

  function handlePressDetail() {
    navigation.navigate('Details');
  }

  function handlePressPayment() {
    navigation.navigate('Success');
  }

  return (
    <View style={styles.container}>
      <Header
        title="Checkout"
        subtitle="Ready to start working?"
        showRightButton={false}
      />
      <View style={styles.content}>
        <ScrollView>
          <RenderCheckoutDetail onPress={handlePressDetail} />
          <RenderCheckoutData />
          <RenderPaymentMethod />
        </ScrollView>
        <View style={styles.bookingContainer}>
          <RenderProceedPayment onPress={handlePressPayment} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  sectionTitle: {
    ...globalStyles.h3,
    ...globalStyles.textBlack,
    marginBottom: 12,
  },
  proceedButton: {
    ...globalStyles.flexRow,
    ...globalStyles.itemsCenter,
    ...globalStyles.justifyCenter,
    ...globalStyles.cornerMD,
    backgroundColor: colors.primary,
    padding: 14,
  },
  icon: {
    marginLeft: 4,
  },
  checkoutItem: {
    ...globalStyles.flexRow,
    ...globalStyles.justifyBetween,
    paddingVertical: 14,
  },
  paymentContainer: {
    ...globalStyles.flexRow,
    marginHorizontal: -10,
    marginBottom: 16,
  },
  paymentButton: {
    ...globalStyles.justifyCenter,
    ...globalStyles.itemsCenter,
    ...globalStyles.cornerLG,
    flex: 1,
    paddingVertical: 24,
    paddingHorizontal: 52,
    borderWidth: 1,
    borderColor: colors.greyContainer,
    marginHorizontal: 14,
  },
  content: {
    flex: 1,
    ...globalStyles.justifyBetween,
  },
  bookingContainer: {
    paddingTop: 16,
  },
});
