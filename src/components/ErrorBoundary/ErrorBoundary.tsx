import { Component, ErrorInfo, ReactNode } from 'react';
import styles from './ErrorBoundary.module.css';

interface Props {
  children: ReactNode;
  /** Change this (e.g. to the current URL) to clear the error after navigation */
  resetKey?: string;
}

interface State {
  hasError: boolean;
}

/**
 * Catches errors from any component below it so one broken piece shows a
 * friendly message instead of blanking the whole site.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Portfolio render error:', error, info.componentStack);
  }

  componentDidUpdate(prev: Props) {
    if (this.state.hasError && prev.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className={styles.wrap} role="alert">
        <p className={styles.title}>Something went wrong loading this page.</p>
        <p className={styles.text}>Please refresh, or head back to the home page.</p>
        <div className={styles.actions}>
          <button className={styles.button} onClick={() => window.location.reload()}>
            Refresh
          </button>
          <a className={styles.button} href={import.meta.env.BASE_URL}>
            Home
          </a>
        </div>
      </div>
    );
  }
}
