import { useState, useEffect } from 'react';

function Details({ info }) {
  const [userDetails, setUserDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [avatarLoaded, setAvatarLoaded] = useState(false);

  useEffect(() => {
    if (!info) {
      setUserDetails(null);
      return;
    }

    let isMounted = true;

    const fetchUserDetails = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const response = await fetch(
          `https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/hooks-context/use-effect/data/${info.id}.json`
        );
        
        if (!response.ok) {
          throw new Error('Ошибка загрузки');
        }
        
        const data = await response.json();
        
        if (isMounted) {
          setUserDetails(data);
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message);
          setLoading(false);
        }
      }
    };

    fetchUserDetails();

    return () => {
      isMounted = false;
    };
  }, [info?.id]);

  if (loading) {
    return (
      <div className="details">
        <p className="loading">Загрузка...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="details">
        <p className="error">Ошибка: {error}</p>
      </div>
    );
  }

  if (!userDetails) {
    return (
      <div className="details">
        <p className="placeholder">Нет данных</p>
      </div>
    );
  }

  return (
    <div className="details">
      <div className="details-content">
        {!avatarLoaded && <div className="avatar-placeholder">Идет загрузка картинки...</div>}
        <img 
          src={userDetails.avatar} 
          alt={userDetails.name}
          onLoad={() => setAvatarLoaded(true)}
          className="details-avatar"
        />
        <div className="details-info">
          <div className="detail-row">
            <span className="detail-label">Имя:</span>
            <span className="detail-value">{userDetails.name}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Город:</span>
            <span className="detail-value">{userDetails.details?.city || '—'}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Компания:</span>
            <span className="detail-value">{userDetails.details?.company || '—'}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Должность:</span>
            <span className="detail-value">{userDetails.details?.position || '—'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Details;