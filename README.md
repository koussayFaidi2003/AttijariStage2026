<div align="center">

<img src="images.png" alt="Logo" width="200"/>

# 📡 FortiGate Monitoring Infrastructure

**Supervision SNMP multi-sites — Siège & Agences**

![FortiGate](https://img.shields.io/badge/FortiGate-Firewall-EE3124?style=for-the-badge&logo=fortinet&logoColor=white)
![SNMP](https://img.shields.io/badge/Protocol-SNMPv2c-0078D4?style=for-the-badge)
![Python](https://img.shields.io/badge/Collector-Python_3-3776AB?style=for-the-badge&logo=python&logoColor=white)
![OSPF](https://img.shields.io/badge/Routing-OSPF-00B388?style=for-the-badge)
![VPN](https://img.shields.io/badge/Tunnels-IPsec_VPN-6C3483?style=for-the-badge)

---

*Guide complet de déploiement, vérification et collecte de données pour l'infrastructure de monitoring FortiGate.*

> 💡 **La VM Monitoring est disponible dans le dépôt :** [AttijariStage2026](https://drive.google.com/file/d/1bjXeURQdJguIPS20T2U5p_Iuaq8H9IOr/view?usp=sharing)

</div>

---

## 📑 Table des Matières

- [Architecture Réseau](#-architecture-réseau)
- [Prérequis](#-prérequis)
- [Vérifications FortiGate](#-vérifications-fortigate)
  - [État du système](#1--état-du-système)
  - [Routage OSPF](#2--routage-ospf)
  - [Tunnels VPN IPsec](#3--tunnels-vpn-ipsec)
- [Tests depuis la VM Monitoring](#-tests-depuis-la-vm-monitoring)
  - [Connectivité réseau](#4--connectivité-réseau)
  - [Validation SNMP](#5--validation-snmp)
- [Collecte de Données](#-collecte-de-données)
- [Récupération des CSV](#-récupération-des-csv-sur-le-pc-local)
- [Dépannage](#-dépannage)

---

## 🏗️ Architecture Réseau

```
                         ┌──────────────────────┐
                         │      SiegeFW         │
                         │   192.168.245.1      │
                         │     (FortiGate)      │
                         └──────────┬───────────┘
                                    │
                         ┌──────────┴───────────┐
                         │    Réseau GNS3       │
                         │   / Infrastructure   │
                         │   192.168.245.0/24   │
                         └──────┬────────┬──────┘
                                │        │
                    ┌───────────┘        └───────────┐
                    │                                │
          ┌─────────▼─────────┐            ┌─────────▼─────────┐
          │      AG1FW        │            │      AG2FW        │
          │  192.168.245.2    │            │  192.168.245.3    │
          │   (FortiGate)     │            │   (FortiGate)     │
          └───────────────────┘            └───────────────────┘

                      Réseau de Monitoring
                                │
                         ┌──────▼──────────┐
                         │  Monitoring VM  │
                         │ 192.168.245.10  │
                         │ Collecteur SNMP │
                         └─────────────────┘
```

| Équipement | Adresse IP | Fonction | Rôle |
|:---|:---|:---|:---|
| **SiegeFW** | `192.168.245.1` | FortiGate – Siège | Pare-feu principal |
| **AG1FW** | `192.168.245.2` | FortiGate – Agence 1 | Pare-feu agence |
| **AG2FW** | `192.168.245.3` | FortiGate – Agence 2 | Pare-feu agence |
| **Monitoring VM** | `192.168.245.10` | Collecteur SNMP | Supervision centralisée |

> **Réseau de supervision :** `192.168.245.0/24`  
> **Communauté SNMP :** `MONITORING`

---

## ✅ Prérequis

Avant de commencer, assurez-vous que les éléments suivants sont en place :

| Composant | Détail |
|:---|:---|
| 🔐 Accès SSH | VM Monitoring (`192.168.245.10`) |
| 🖥️ Accès console | FortiGate SiegeFW, AG1FW, AG2FW |
| 🐍 Python 3 | Environnement virtuel configuré dans `~/fortigate-monitoring` |
| 📦 Paquet SNMP | `snmp` & `snmp-mibs-downloader` installés sur la VM |
| 🌐 Connectivité | Réseau `192.168.245.0/24` opérationnel |

---

## 🔧 Vérifications FortiGate

> Ces commandes sont exécutées **directement sur la console FortiGate** de chaque équipement.

### 1. 📊 État du système

Vérifier la version, le serial number et l'état général du FortiGate :

```bash
get system status
```

---

### 2. 🛣️ Routage OSPF

Vérifier que les adjacences OSPF sont établies entre les sites :

```bash
get router info ospf neighbor
```

---

### 3. 🔒 Tunnels VPN IPsec

Vérifier l'état des tunnels VPN entre le siège et les agences :

```bash
get vpn ipsec tunnel summary
```

Pour un diagnostic détaillé :

```bash
diagnose vpn tunnel list
```


---

## 🖥️ Tests depuis la VM Monitoring

> Ces commandes sont exécutées sur la **VM Monitoring** (`192.168.245.10`).

### 4. 🌐 Connectivité réseau

Vérifier que la VM peut joindre chaque FortiGate :

```bash
# Siège
ping -c 4 192.168.245.1

# Agence 1
ping -c 4 192.168.245.2

# Agence 2
ping -c 4 192.168.245.3
```

> Toutes les réponses doivent indiquer **0% packet loss**.

---

### 5. 📡 Validation SNMP

Tester la réponse SNMP de chaque FortiGate. Les exemples ci-dessous ciblent le **Siège** (`192.168.245.1`) — répéter pour `.2` et `.3`.

#### Récupérer la description système

```bash
snmpget -v2c -c MONITORING 192.168.245.1 1.3.6.1.2.1.1.1.0
```

#### Récupérer l'uptime

```bash
snmpget -v2c -c MONITORING 192.168.245.1 1.3.6.1.2.1.1.3.0
```

#### Récupérer le hostname

```bash
snmpget -v2c -c MONITORING 192.168.245.1 1.3.6.1.2.1.1.5.0
```

<details>
<summary>📋 Récapitulatif des OIDs utilisés</summary>

| OID | Description |
|:---|:---|
| `1.3.6.1.2.1.1.1.0` | sysDescr – Description du système |
| `1.3.6.1.2.1.1.3.0` | sysUpTime – Temps de fonctionnement |
| `1.3.6.1.2.1.1.5.0` | sysName – Nom de l'équipement |

</details>

---

## 📦 Collecte de Données

### Lancer le collecteur Python

```bash
# 1. Se placer dans le répertoire du projet
cd ~/fortigate-monitoring

# 2. Activer l'environnement virtuel
source venv/bin/activate

# 3. Lancer la collecte
python collector.py
```

### Vérifier les fichiers générés

```bash
# Lister les fichiers CSV avec leur taille
ls -lh data/

# Inspecter les premières lignes de chaque fichier
head data/*.csv
```

> [!CAUTION]
> ### ⚠️ Conservation de l'historique
> Le collecteur fonctionne en **mode incrémental** (append). Les nouvelles observations sont **ajoutées** aux fichiers CSV existants.
>
> **Ne JAMAIS exécuter :**
> ```bash
> rm data/*.csv   # ❌ INTERDIT – Perte totale de l'historique
> ```

---

## 💾 Récupération des CSV sur le PC local

Après la collecte, transférer les données vers votre poste de travail via SCP :

```bash
scp -r monitor@192.168.245.10:/home/monitor/fortigate-monitoring/data C:\Users\<VOTRE_NOM>\Desktop\fortigate-data
```

> Remplacer `<VOTRE_NOM>` par votre nom d'utilisateur Windows.

---

## 🔍 Dépannage

<details>
<summary><strong>SNMP timeout – Pas de réponse</strong></summary>

1. Vérifier que la communauté SNMP est bien `MONITORING` sur le FortiGate :
   ```bash
   show system snmp community
   ```
2. Vérifier que l'interface de management autorise SNMP :
   ```bash
   show system interface <nom_interface>
   ```
3. Tester avec `snmpwalk` pour un diagnostic plus large :
   ```bash
   snmpwalk -v2c -c MONITORING 192.168.245.1 1.3.6.1.2.1.1
   ```

</details>

<details>
<summary><strong>OSPF – Voisin bloqué en état Init/2-Way</strong></summary>

1. Vérifier la configuration OSPF des deux côtés :
   ```bash
   show router ospf
   ```
2. S'assurer que les `area-id` et `network` correspondent.
3. Vérifier les timers Hello/Dead.

</details>

<details>
<summary><strong>VPN tunnel DOWN</strong></summary>

1. Vérifier la phase 1 :
   ```bash
   diagnose vpn ike gateway list
   ```
2. Vérifier la phase 2 :
   ```bash
   diagnose vpn tunnel list
   ```
3. Comparer les pre-shared keys et les paramètres de chiffrement entre les deux extrémités.

</details>

<details>
<summary><strong>Collecteur Python – Erreur de connexion</strong></summary>

1. Vérifier que l'environnement virtuel est activé :
   ```bash
   which python   # Doit pointer vers ~/fortigate-monitoring/venv/bin/python
   ```
2. Vérifier les dépendances :
   ```bash
   pip list
   ```
3. Tester manuellement une requête SNMP avant de relancer le collecteur.

</details>

---

<div align="center">

**Fait avec ❤️ pour l'infrastructure réseau Attijari**

</div>
