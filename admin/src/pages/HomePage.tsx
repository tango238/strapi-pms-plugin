import { Main } from '@strapi/design-system';
import { useIntl } from 'react-intl';
import { getTranslation } from '../utils/getTranslation';

export const HomePage = () => {
  const { formatMessage } = useIntl();

  return (
    <Main>
      <div style={{ padding: '40px' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '20px' }}>
          {formatMessage({
            id: getTranslation('homepage.title'),
            defaultMessage: 'Hello World Plugin',
          })}
        </h1>
        <p style={{ fontSize: '1.2rem', color: '#666' }}>
          {formatMessage({
            id: getTranslation('homepage.description'),
            defaultMessage: 'Welcome to your first Strapi 5 plugin!',
          })}
        </p>
        <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#f0f0ff', borderRadius: '8px' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>
            {formatMessage({
              id: getTranslation('homepage.api.title'),
              defaultMessage: 'API Endpoints',
            })}
          </h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ marginBottom: '10px' }}>
              <code style={{ backgroundColor: '#e0e0e0', padding: '4px 8px', borderRadius: '4px' }}>
                GET /api/hello-world
              </code>
              <span style={{ marginLeft: '10px', color: '#666' }}>- Get hello world message</span>
            </li>
            <li style={{ marginBottom: '10px' }}>
              <code style={{ backgroundColor: '#e0e0e0', padding: '4px 8px', borderRadius: '4px' }}>
                GET /api/hello-world/greet/:name
              </code>
              <span style={{ marginLeft: '10px', color: '#666' }}>- Get personalized greeting</span>
            </li>
          </ul>
        </div>
      </div>
    </Main>
  );
};
