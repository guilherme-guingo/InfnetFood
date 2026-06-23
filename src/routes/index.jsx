import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AuthContext } from '../context/AuthContext.jsx';

import AuthRoutes from './AuthRoutes.jsx';
import AppRoutes from './AppRoutes.jsx';

export default function Routes() {
  const { user } = useContext(AuthContext);

  return (
    <NavigationContainer>
      {user == null ? <AuthRoutes /> : <AppRoutes />}
    </NavigationContainer>
  );
}