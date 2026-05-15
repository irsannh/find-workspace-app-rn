import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { colors } from '../../assets/styles/colors';
import { globalStyles } from '../../assets/styles/globalStyles';
import InputText from '../components/InputText';
import { newsWorthy } from '../../data/newsWorthy';
import NewsWorthyItem from '../components/NewsWorthyItem';
import BottomNav from '../components/BottomNav';

type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Home'
>;

function RenderHeader() {
  return (
    <View style={styles.headerContainer}>
      <View style={globalStyles.flexRow}>
        <Image
          source={require('../../assets/images/profile_1.png')}
          style={styles.profileContainer}
        />
        <View>
          <Text style={globalStyles.textBlack}>Hi, Shayna</Text>
          <Text style={[globalStyles.font700, globalStyles.textBlack]}>
            @Shaynawork
          </Text>
        </View>
      </View>
      <View style={globalStyles.flexRow}>
        <Image
          source={require('../../assets/icons/gift.png')}
          style={styles.iconContainer}
        />
        <Image
          source={require('../../assets/icons/notification.png')}
          style={styles.iconContainer}
        />
      </View>
    </View>
  );
}

function RenderSearch() {
  return (
    <View style={styles.sectionContainer}>
      <InputText
        icon={require('../../assets/icons/location.png')}
        placeholder="Find work spaces in Jakarta"
      />
    </View>
  );
}

function RenderPopularSection() {
  return (
    <View style={styles.sectionContainer}>
      <Text style={[styles.sectionTitle, globalStyles.h1]}>Popular</Text>
      <View style={globalStyles.flexRow}>
        <Image
          source={require('../../assets/images/item_1_a.png')}
          style={styles.popularMainImage}
        />
        <View>
          <Image
            source={require('../../assets/images/item_1_b.png')}
            style={styles.popularImage}
          />
          <Image
            source={require('../../assets/images/item_1_c.png')}
            style={styles.popularImage}
          />
        </View>
      </View>
      <View style={styles.popularContent}>
        <View>
          <Text style={[globalStyles.h2, globalStyles.textBlack]}>
            IndoorWork
          </Text>
          <Text style={globalStyles.textGrey}>Jalan Angga Bekerja No. 10</Text>
        </View>
        <View style={styles.popularPriceContainer}>
          <Text style={styles.popularPriceLabel}>$599/day</Text>
        </View>
      </View>
    </View>
  );
}

function RenderNewsWorthy() {
  const navigation = useNavigation<HomeScreenNavigationProp>();

  function handlePress() {
    navigation.navigate('Details');
  }

  return (
    <View style={styles.sectionContainer}>
      <Text style={[styles.sectionTitle, globalStyles.h1]}>Newsworthy</Text>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={newsWorthy}
        keyExtractor={item => item.title}
        renderItem={({ item }) => (
          <NewsWorthyItem
            title={item.title}
            price={item.price}
            address={item.address}
            image={item.image}
            onPress={handlePress}
          />
        )}
      />
    </View>
  );
}

export default function Home() {
  return (
    <View style={styles.container}>
      <View style={styles.contentContainer}>
        <RenderHeader />
        <RenderSearch />
        <ScrollView>
          <RenderPopularSection />
          <RenderNewsWorthy />
        </ScrollView>
      </View>
      <BottomNav />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.greyLight,
  },
  headerContainer: {
    ...globalStyles.flexRow,
    ...globalStyles.itemsCenter,
    ...globalStyles.justifyBetween,
    padding: 24,
  },
  contentContainer: {
    flex: 1,
    backgroundColor: colors.white,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  profileContainer: {
    width: 50,
    height: 50,
    marginRight: 10,
  },
  iconContainer: {
    width: 24,
    height: 24,
    marginLeft: 10,
  },
  sectionContainer: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  popularMainImage: {
    ...globalStyles.cornerXL,
    flex: 1,
    height: 200,
    marginRight: 10,
  },
  popularImage: {
    ...globalStyles.cornerMD,
    width: 130,
    height: 95,
    marginBottom: 10,
  },
  sectionTitle: {
    ...globalStyles.textBlack,
    marginBottom: 12,
  },
  popularContent: {
    ...globalStyles.flexRow,
    ...globalStyles.justifyBetween,
  },
  popularPriceContainer: {
    ...globalStyles.justifyCenter,
    ...globalStyles.itemsCenter,
    paddingHorizontal: 12,
    paddingVertical: 8,
    ...globalStyles.cornerXS,
    backgroundColor: colors.secondary,
  },
  popularPriceLabel: {
    ...globalStyles.font600,
    ...globalStyles.textPrimary,
  },
  scrollContainer: {
    height: '100%',
  },
});
