import React, { useState, useEffect } from "react";
import axios from "axios";

const UserList = () => {
  // State pour stocker la liste des utilisateurs
  const [listOfUser, setListOfUser] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // useEffect pour récupérer les données au chargement du composant
  useEffect(() => {
    // Fonction pour récupérer les utilisateurs
    const fetchUsers = async () => {
      try {
        setLoading(true);
        // Appel API avec axios
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/users"
        );
        // Sauvegarder les données dans le state
        setListOfUser(response.data);
        setLoading(false);
      } catch (err) {
        setError("Erreur lors du chargement des utilisateurs");
        setLoading(false);
        console.error("Erreur:", err);
      }
    };

    fetchUsers();
  }, []); // Le tableau vide [] signifie: exécuter une seule fois au montage

  // Affichage pendant le chargement
  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Chargement des utilisateurs...</p>
      </div>
    );
  }

  // Affichage en cas d'erreur
  if (error) {
    return (
      <div className="error-container">
        <p className="error-message">{error}</p>
      </div>
    );
  }

  // Affichage de la liste des utilisateurs
  return (
    <div className="user-list-container">
      <h1 className="title">👥 Liste des Utilisateurs</h1>
      <p className="subtitle">Total: {listOfUser.length} utilisateurs</p>

      <div className="users-grid">
        {listOfUser.map((user) => (
          <div key={user.id} className="user-card">
            <div className="user-header">
              <div className="user-avatar">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="user-info">
                <h3 className="user-name">{user.name}</h3>
                <p className="user-username">@{user.username}</p>
              </div>
            </div>

            <div className="user-details">
              <div className="detail-item">
                <span className="detail-icon">📧</span>
                <span className="detail-text">{user.email}</span>
              </div>

              <div className="detail-item">
                <span className="detail-icon">📱</span>
                <span className="detail-text">{user.phone}</span>
              </div>

              <div className="detail-item">
                <span className="detail-icon">🌐</span>
                <span className="detail-text">{user.website}</span>
              </div>

              <div className="detail-item">
                <span className="detail-icon">🏢</span>
                <span className="detail-text">{user.company.name}</span>
              </div>

              <div className="detail-item">
                <span className="detail-icon">📍</span>
                <span className="detail-text">
                  {user.address.city}, {user.address.street}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;
