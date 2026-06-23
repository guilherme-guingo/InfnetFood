import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2f3640',
    marginTop: 16,
    marginBottom: 12,
  },
  paymentContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  paymentOption: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#dcdde1',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    marginHorizontal: 4,
    backgroundColor: '#f5f6fa',
  },
  paymentOptionSelected: {
    borderColor: '#e84118',
    backgroundColor: '#ffeaa7',
  },
  paymentText: {
    fontSize: 14,
    color: '#2f3640',
    fontWeight: '600',
  },
  paymentTextSelected: {
    color: '#e84118',
  },
  summaryContainer: {
    backgroundColor: '#f5f6fa',
    padding: 16,
    borderRadius: 8,
    marginTop: 20,
    marginBottom: 20,
  },
  totalText: {
    fontSize: 16,
    color: '#7f8fa6',
  },
  totalValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#e84118',
    marginTop: 4,
  },
  errorText: {
    color: '#c23616',
    marginBottom: 16,
    textAlign: 'center',
    fontWeight: 'bold',
  },
});