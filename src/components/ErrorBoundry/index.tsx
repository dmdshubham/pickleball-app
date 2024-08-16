import React, { Component, ReactNode } from 'react';
import { View } from 'react-native';
import { styles } from './styles';
import { API_ERROR_RESPONSE } from '@constants/apiResponse';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error | null
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { 
      hasError: false,
      error: null
    };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Log error to an error reporting service
    this.setState({ error });
  }

  render() {
    if (this.state.hasError) {
      return <View style={styles.container}>{API_ERROR_RESPONSE.SOMETHING_WENT_WRONG}</View>;
    }
    return this.props.children;
  }
}

export default ErrorBoundary;

