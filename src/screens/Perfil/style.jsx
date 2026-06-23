import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 20,
    alignItems: 'center',
  },
  photoContainer: {
    marginTop: 40,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  photo: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 3,
    borderColor: '#e84118',
  },
  name: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2f3640',
    marginBottom: 8,
  },
  email: {
    fontSize: 16,
    color: '#7f8fa6',
    marginBottom: 40,
  },
  ordersButton: {
    width: '100%',
    backgroundColor: '#f5f6fa',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#dcdde1',
  },
  ordersButtonText: {
    color: '#2f3640',
  },
  logoutButton: {
    width: '100%',
    backgroundColor: '#2f3640',
  },
});