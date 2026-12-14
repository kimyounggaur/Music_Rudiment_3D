import { Component, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class AppErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render(): ReactNode {
    if (!this.state.hasError) return this.props.children;
    return (
      <main style={{ display: 'grid', placeItems: 'center', minHeight: '100vh', padding: '24px' }}>
        <div role="alert" style={{ textAlign: 'center', maxWidth: '420px' }}>
          <p>화면을 표시하는 중 문제가 생겼어요.</p>
          <button
            type="button"
            onClick={() => globalThis.location.reload()}
            style={{ minWidth: '44px', minHeight: '44px', padding: '10px 20px', cursor: 'pointer' }}
          >
            새로고침
          </button>
        </div>
      </main>
    );
  }
}
