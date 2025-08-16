# 🏢 SNDP AGIL Business Intelligence Dashboard

Application Angular moderne pour la visualisation de données et la prédiction de chiffre d'affaires de SNDP AGIL Energy.

## 🚀 Fonctionnalités

### 🏠 Page d'Accueil
- Présentation de SNDP AGIL et ses produits
- Authentification par email/mot de passe
- Fonction "Mot de passe oublié"

### 📊 Dashboard Business Intelligence
- **PowerBI Integration** : Accès aux tableaux de bord interactifs
- **Prédictions IA** : Modèle Prophet pour prédire le chiffre d'affaires
- **Visualisations** : Graphiques et métriques en temps réel

### 🔮 Module de Prédiction
- Sélection du mois pour la prédiction
- Affichage du chiffre d'affaires prédit
- Visualisation graphique (prophet.PNG)
- Intégration avec l'API Flask

## 🛠️ Technologies Utilisées

- **Frontend** : Angular 19 + TypeScript
- **Backend** : Flask (Python) avec modèle Prophet
- **Authentification** : Service Angular personnalisé
- **HTTP** : HttpClient pour les appels API
- **Routing** : Angular Router avec guards
- **Styling** : CSS moderne avec gradients

## 📁 Structure du Projet

```
src/app/
├── authentication/          # Page d'accueil et connexion
├── dashboard/              # Dashboard principal
├── login/                  # Composant de connexion (alternatif)
├── auth.service.ts         # Service d'authentification
├── auth-guard.ts           # Protection des routes
├── prediction.service.ts   # Service pour l'API Flask
└── app.routes.ts          # Configuration des routes
```

## 🔧 Installation et Configuration

### 1. Installation des dépendances
```bash
npm install
```

### 2. Configuration de l'API Flask
Assurez-vous que votre API Flask fonctionne sur `http://localhost:5000`

### 3. Ajouter l'image prophet.PNG
Placez votre image `prophet.PNG` dans le dossier `src/assets/`

### 4. Configuration PowerBI
Dans `dashboard.ts`, remplacez `YOUR_POWERBI_URL_HERE` par l'URL de votre dashboard PowerBI

## 🚀 Lancement de l'Application

### Mode Développement
```bash
npm start
```
L'application sera disponible sur `http://localhost:4200`

### Build de Production
```bash
npm run build
```

## 🔐 Authentification

### Comptes de Test
- **Email** : `test@example.com`
- **Mot de passe** : `password`

### Fonctionnalités d'Auth
- Connexion avec validation
- Sauvegarde de l'état dans localStorage
- Protection des routes avec AuthGuard
- Déconnexion automatique

## 🔮 API de Prédiction

### Endpoints Flask

#### GET /predict
```json
{
  "prediction": 18500000.00
}
```

#### POST /predict
```json
{
  "periods": 1,
  "start_date": "2025-01-01"
}
```

### Utilisation du Service
```typescript
// Prédiction par défaut
this.predictionService.getDefaultPrediction()

// Prédiction pour un mois spécifique
this.predictionService.getPredictionForMonth('2025-01')
```

## 🎨 Personnalisation

### Thème et Couleurs
Les couleurs sont définies dans les fichiers CSS avec des gradients modernes :
- **Primaire** : Bleu-violet gradient
- **Secondaire** : Rouge-rose gradient
- **Succès** : Vert gradient

### Logo et Branding
- Logo SNDP AGIL intégré depuis le site officiel
- Couleurs et style cohérents avec l'identité de l'entreprise

## 📊 Intégration PowerBI

1. Obtenez l'URL publique de votre dashboard PowerBI
2. Mettez à jour la méthode `openPowerBI()` dans `dashboard.ts`
3. Le dashboard s'ouvrira dans un nouvel onglet

## 🐛 Résolution de Problèmes

### Erreur CORS avec l'API Flask
Ajoutez Flask-CORS à votre API :
```python
from flask_cors import CORS
CORS(app)
```

### Problème de TypeScript Server
Redémarrez le serveur TS : `Ctrl+Shift+P` → "TypeScript: Restart TS Server"

### Erreurs de Build
Vérifiez que tous les imports sont corrects et que les services sont bien injectés

## 📝 Prochaines Étapes

1. **Ajouter plus de métriques** dans le dashboard
2. **Implémenter l'envoi d'email** pour la récupération de mot de passe
3. **Ajouter des tests unitaires** pour les composants
4. **Optimiser les performances** avec lazy loading
5. **Ajouter la PWA** pour une utilisation mobile

## 👥 Support

Pour toute question ou support, contactez l'équipe de développement SNDP AGIL.

---

**© 2025 SNDP AGIL Energy - Efficacité énergétique et technologie de pointe**
