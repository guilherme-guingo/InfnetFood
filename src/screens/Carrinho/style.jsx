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
  itemCard: {
    backgroundColor: '#f5f6fa',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#dcdde1',
  },
  itemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2f3640',
  },
  itemQty: {
    fontSize: 14,
    color: '#7f8fa6',
    marginTop: 4,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#e84118',
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: '#dcdde1',
    paddingTop: 20,
    marginTop: 10,
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  totalText: {
    fontSize: 18,
    color: '#2f3640',
  },
  totalValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#e84118',
  },
  emptyText: {
    fontSize: 16,
    color: '#7f8fa6',
    textAlign: 'center',
    marginTop: 40,
  },
});