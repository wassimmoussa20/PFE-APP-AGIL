# Configuration pour Google Colab - API SNDP AGIL Prophet

## Installation des dépendances
```python
# Installer les packages nécessaires
!pip install flask flask-cors prophet pandas numpy scikit-learn joblib

# Installer ngrok pour l'exposition publique
!pip install pyngrok
```

## Configuration ngrok
```python
from pyngrok import ngrok
import os

# Configurer votre token ngrok (optionnel mais recommandé)
# ngrok.set_auth_token("VOTRE_TOKEN_NGROK")

# Démarrer le tunnel ngrok
public_url = ngrok.connect(5000)
print(f"🌐 URL publique de votre API : {public_url}")
print(f"📋 Copiez cette URL dans prediction.service.ts")
```

## Code complet pour Colab
```python
# 1. Installer les dépendances
!pip install flask flask-cors prophet pandas numpy scikit-learn joblib pyngrok

# 2. Code de l'API Flask (coller le contenu de flask_api.py ici)

# 3. Démarrer ngrok en arrière-plan
from pyngrok import ngrok
import threading
import time

# Démarrer ngrok
public_url = ngrok.connect(5000)
print(f"🌐 URL publique : {public_url}")

# Fonction pour démarrer Flask
def start_flask():
    app.run(host='0.0.0.0', port=5000, debug=False)

# Démarrer Flask dans un thread séparé
flask_thread = threading.Thread(target=start_flask)
flask_thread.daemon = True
flask_thread.start()

print("✅ API démarrée ! Utilisez l'URL ngrok dans votre application Angular.")
print("⚠️  Cette cellule doit rester en cours d'exécution pour maintenir l'API active.")

# Garder le script en vie
try:
    while True:
        time.sleep(1)
except KeyboardInterrupt:
    print("🛑 Arrêt de l'API")
```

## Instructions d'utilisation

1. **Dans Google Colab :**
   - Exécutez les cellules d'installation des dépendances
   - Assurez-vous que votre fichier `modelProphet.pkl` est uploadé
   - Exécutez le code de l'API avec ngrok
   - Copiez l'URL ngrok affichée

2. **Dans votre projet Angular :**
   - Ouvrez `src/app/prediction.service.ts`
   - Remplacez `'https://VOTRE_URL_NGROK_ICI'` par l'URL ngrok réelle
   - Exemple : `'https://abc123.ngrok.io'`

3. **Test de l'API :**
   - Accédez à `{votre_url_ngrok}/health` pour vérifier l'état
   - Testez avec `{votre_url_ngrok}/predict` pour les prédictions

## Endpoints disponibles

- `GET /` - État général de l'API
- `GET /health` - Vérification de santé
- `GET /predict` - Prédictions par défaut (24 mois)
- `POST /predict` - Prédictions personnalisées

## Format de réponse

```json
{
  "prediction": 156789.50,
  "period": "24 mois (2025-2026)",
  "monthly_details": [
    {
      "date": "2025-01-01",
      "prediction": 152000.0,
      "lower_bound": 145000.0,
      "upper_bound": 159000.0
    }
  ],
  "status": "success"
}
```
