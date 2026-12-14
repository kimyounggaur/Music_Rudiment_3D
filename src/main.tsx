import { createRoot } from 'react-dom/client';
import { AppErrorBoundary } from './book/AppErrorBoundary.tsx';

const root = document.getElementById('root');
if (!root) throw new Error('앱의 시작 영역을 찾지 못했습니다.');
const container = root;

function showLoadError(): void {
  const main = document.createElement('main');
  main.style.display = 'grid';
  main.style.placeItems = 'center';
  main.style.minHeight = '100vh';
  main.style.padding = '24px';

  const alertBox = document.createElement('div');
  alertBox.setAttribute('role', 'alert');
  alertBox.style.textAlign = 'center';
  alertBox.style.maxWidth = '420px';

  const message = document.createElement('p');
  message.textContent = '교과서를 불러오지 못했어요. 네트워크 연결을 확인한 뒤 새로고침해 주세요.';

  const reloadButton = document.createElement('button');
  reloadButton.type = 'button';
  reloadButton.textContent = '새로고침';
  reloadButton.style.minWidth = '44px';
  reloadButton.style.minHeight = '44px';
  reloadButton.style.padding = '10px 20px';
  reloadButton.style.cursor = 'pointer';
  reloadButton.addEventListener('click', () => globalThis.location.reload());

  alertBox.append(message, reloadButton);
  main.append(alertBox);
  container.replaceChildren(main);
}

// v3 R9: the printed book is the only app (the v1 shell and the frozen legacy renderer were removed).
void import('./book/entry.tsx')
  .then(({ default: App }) =>
    createRoot(container).render(
      <AppErrorBoundary>
        <App />
      </AppErrorBoundary>,
    ),
  )
  .catch(() => {
    showLoadError();
  });
