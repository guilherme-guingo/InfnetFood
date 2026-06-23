import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  mapImage: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  titleContainer: {
    padding: 16,
    backgroundColor: '#f5f6fa',
    borderBottomWidth: 1,
    borderBottomColor: '#dcdde1',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2f3640',
  },
  listContainer: {
    padding: 16,
    paddingBottom: 40,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#dcdde1',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  markerIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  infoContainer: {
    flex: 1,
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2f3640',
    marginBottom: 4,
  },
  restaurantAddress: {
    fontSize: 14,
    color: '#7f8fa6',
  },
});