import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 20,
  },
  listContainer: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: '#f5f6fa',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#dcdde1',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  restaurant: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2f3640',
  },
  date: {
    fontSize: 14,
    color: '#7f8fa6',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#dcdde1',
  },
  status: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#e84118',
  },
  total: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2f3640',
  },
  emptyText: {
    fontSize: 16,
    color: '#7f8fa6',
    textAlign: 'center',
    marginTop: 40,
  }
});