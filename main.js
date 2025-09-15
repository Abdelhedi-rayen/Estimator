<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Estimateur de Prix - Service de Nettoyage</title>
    <style>
        :root {
            --primary: #2B78E4;
            --primary-dark: #1c5bb8;
            --secondary: #FF9900;
            --secondary-dark: #e08600;
            --light: #F5F5F5;
            --dark: #333333;
            --success: #28a745;
            --danger: #dc3545;
            --gray: #6c757d;
            --light-gray: #e9ecef;
        }
        
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        body {
            background-color: #f8f9fa;
            color: var(--dark);
            line-height: 1.6;
            padding: 20px;
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
        }
        
        .container {
            max-width: 800px;
            width: 100%;
            margin: 0 auto;
            padding: 25px;
            background: white;
            border-radius: 12px;
            box-shadow: 0 5px 25px rgba(0,0,0,0.1);
        }
        
        h1 {
            text-align: center;
            color: var(--primary);
            margin-bottom: 30px;
            font-size: 28px;
        }
        
        .progress-bar {
            display: flex;
            justify-content: space-between;
            margin-bottom: 40px;
            position: relative;
        }
        
        .progress-bar::before {
            content: '';
            position: absolute;
            top: 50%;
            left: 0;
            transform: translateY(-50%);
            height: 6px;
            width: 100%;
            background-color: #e0e0e0;
            z-index: 1;
            border-radius: 3px;
        }
        
        .progress-step {
            width: 36px;
            height: 36px;
            background-color: #e0e0e0;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            position: relative;
            z-index: 2;
            color: #777;
            border: 3px solid #e0e0e0;
            transition: all 0.3s ease;
        }
        
        .progress-step.active {
            background-color: var(--primary);
            color: white;
            border-color: var(--primary);
        }
        
        .progress-step.completed {
            background-color: var(--success);
            color: white;
            border-color: var(--success);
        }
        
        .form-step {
            display: none;
            padding: 20px;
            border: 1px solid #eee;
            border-radius: 8px;
            background: #fafafa;
        }
        
        .form-step.active {
            display: block;
            animation: fadeIn 0.5s;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        
        .form-group {
            margin-bottom: 25px;
        }
        
        h2 {
            color: var(--primary);
            margin-bottom: 20px;
            font-size: 22px;
        }
        
        h3 {
            color: var(--dark);
            margin-bottom: 15px;
            font-size: 18px;
        }
        
        label {
            display: block;
            margin-bottom: 10px;
            font-weight: bold;
            color: #444;
        }
        
        .btn-group {
            display: flex;
            gap: 15px;
            flex-wrap: wrap;
        }
        
        .btn {
            padding: 14px 25px;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-weight: bold;
            transition: all 0.3s;
            font-size: 16px;
        }
        
        .btn-primary {
            background-color: var(--primary);
            color: white;
        }
        
        .btn-primary:hover {
            background-color: var(--primary-dark);
            transform: translateY(-2px);
            box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        }
        
        .btn-secondary {
            background-color: var(--secondary);
            color: white;
        }
        
        .btn-secondary:hover {
            background-color: var(--secondary-dark);
            transform: translateY(-2px);
            box-shadow: 0 4px 8px rgba(0,0,0,0.1);
        }
        
        .btn-outline {
            background-color: transparent;
            border: 2px solid var(--dark);
            color: var(--dark);
        }
        
        .btn-outline:hover {
            background-color: #f0f0f0;
            transform: translateY(-2px);
        }
        
        .range-slider {
            width: 100%;
            margin: 15px 0;
            height: 10px;
            -webkit-appearance: none;
            background: #ddd;
            border-radius: 5px;
            outline: none;
        }
        
        .range-slider::-webkit-slider-thumb {
            -webkit-appearance: none;
            width: 22px;
            height: 22px;
            border-radius: 50%;
            background: var(--primary);
            cursor: pointer;
        }
        
        .range-value {
            text-align: center;
            font-weight: bold;
            margin-top: 8px;
            font-size: 18px;
            color: var(--primary);
        }
        
        .counter {
            display: flex;
            align-items: center;
            gap: 20px;
            justify-content: center;
            margin: 15px 0;
        }
        
        .counter-btn {
            width: 45px;
            height: 45px;
            border-radius: 50%;
            border: 2px solid var(--dark);
            background: white;
            font-size: 22px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.2s;
        }
        
        .counter-btn:hover {
            background: var(--primary);
            color: white;
            border-color: var(--primary);
        }
        
        .counter-value {
            font-size: 24px;
            font-weight: bold;
            min-width: 50px;
            text-align: center;
            color: var(--dark);
        }
        
        .result-card {
            text-align: center;
            padding: 30px;
            background-color: var(--light);
            border-radius: 10px;
            margin-top: 20px;
            border: 2px dashed #ccc;
        }
        
        .price {
            font-size: 42px;
            font-weight: bold;
            color: var(--primary);
            margin: 20px 0;
            text-shadow: 1px 1px 3px rgba(0,0,0,0.2);
        }
        
        .price-details {
            margin-top: 25px;
            text-align: left;
            background: white;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.05);
        }
        
        .detail-item {
            display: flex;
            justify-content: space-between;
            padding: 10px 0;
            border-bottom: 1px solid #eee;
        }
        
        .detail-item:last-child {
            border-bottom: none;
        }
        
        .detail-total {
            font-weight: bold;
            font-size: 18px;
            color: var(--primary);
            margin-top: 10px;
            padding-top: 10px;
            border-top: 2px solid var(--primary);
        }
        
        select, input[type="text"] {
            width: 100%;
            padding: 14px;
            border: 2px solid #ddd;
            border-radius: 6px;
            font-size: 16px;
            margin-top: 5px;
        }
        
        select:focus, input[type="text"]:focus {
            border-color: var(--primary);
            outline: none;
            box-shadow: 0 0 0 3px rgba(43, 120, 228, 0.2);
        }
        
        .option-card {
            border: 2px solid #e0e0e0;
            border-radius: 10px;
            padding: 20px;
            cursor: pointer;
            transition: all 0.3s;
            margin-bottom: 15px;
            flex: 1;
            min-width: 200px;
            text-align: center;
        }
        
        .option-card:hover {
            border-color: var(--primary);
            transform: translateY(-3px);
            box-shadow: 0 5px 15px rgba(0,0,0,0.08);
        }
        
        .option-card.selected {
            border-color: var(--primary);
            background-color: rgba(43, 120, 228, 0.1);
            transform: translateY(-3px);
            box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        }
        
        .option-card h3 {
            color: var(--primary);
            margin-bottom: 10px;
        }
        
        .option-card p {
            color: #666;
            font-size: 14px;
        }
        
        .nav-buttons {
            display: flex;
            justify-content: space-between;
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #eee;
        }
        
        .error-message {
            color: var(--danger);
            margin-top: 5px;
            font-size: 14px;
            display: none;
        }
        
        .service-icon {
            font-size: 24px;
            margin-bottom: 10px;
        }
        
        /* Responsive styles */
        @media (max-width: 768px) {
            .container {
                padding: 15px;
            }
            
            h1 {
                font-size: 24px;
            }
            
            h2 {
                font-size: 20px;
            }
            
            .btn-group {
                flex-direction: column;
            }
            
            .option-card {
                min-width: 100%;
            }
            
            .progress-step {
                width: 30px;
                height: 30px;
                font-size: 14px;
            }
            
            .btn {
                padding: 12px 20px;
                font-size: 14px;
            }
            
            .price {
                font-size: 32px;
            }
        }
        
        @media (max-width: 480px) {
            .container {
                padding: 10px;
            }
            
            h1 {
                font-size: 20px;
            }
            
            h2 {
                font-size: 18px;
            }
            
            .progress-step {
                width: 25px;
                height: 25px;
                font-size: 12px;
            }
            
            .btn {
                padding: 10px 15px;
                font-size: 14px;
            }
            
            .nav-buttons {
                flex-direction: column;
                gap: 10px;
            }
            
            .nav-buttons .btn {
                width: 100%;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Estimateur de Prix - Service de Nettoyage</h1>
        
        <div class="progress-bar">
            <div class="progress-step active" data-title="Service">1</div>
            <div class="progress-step" data-title="Type">2</div>
            <div class="progress-step" data-title="Détails">3</div>
            <div class="progress-step" data-title="Surface">4</div>
            <div class="progress-step" data-title="Résultat">5</div>
        </div>
        
        <form id="estimator-form">
            <!-- Step 1: Service Selection -->
            <div class="form-step active" id="step-1">
                <h2>Sélectionnez le service</h2>
                <div class="form-group">
                    <div class="btn-group">
                        <div class="option-card selected" data-value="fin-chantier">
                            <div class="service-icon">🏗️</div>
                            <h3>Fin Chantier</h3>
                            <p>Nettoyage après construction ou rénovation</p>
                        </div>
                        <div class="option-card" data-value="facades-vitres">
                            <div class="service-icon">🏢</div>
                            <h3>Façades & Vitres</h3>
                            <p>Nettoyage de façades et vitres</p>
                        </div>
                        <div class="option-card" data-value="essentiels-maison">
                            <div class="service-icon">🏠</div>
                            <h3>Essentiels maison</h3>
                            <p>Nettoyage des essentiels de la maison</p>
                        </div>
                        <div class="option-card" data-value="panneaux-solaires">
                            <div class="service-icon">☀️</div>
                            <h3>Panneaux solaires</h3>
                            <p>Nettoyage de panneaux solaires</p>
                        </div>
                    </div>
                </div>
                <div class="nav-buttons">
                    <div></div>
                    <button type="button" class="btn btn-primary next-btn">Suivant</button>
                </div>
            </div>
            
            <!-- Step 2: Service-specific questions -->
            <div class="form-step" id="step-2">
                <!-- Dynamic content will be inserted here -->
            </div>
            
            <!-- Step 3: Additional details -->
            <div class="form-step" id="step-3">
                <!-- Dynamic content will be inserted here -->
            </div>
            
            <!-- Step 4: Surface or additional inputs -->
            <div class="form-step" id="step-4">
                <!-- Dynamic content will be inserted here -->
            </div>
            
            <!-- Step 5: Results -->
            <div class="form-step" id="step-5">
                <h2>Estimation du Prix</h2>
                <div class="result-card">
                    <p>Le prix estimé pour votre service est:</p>
                    <div class="price" id="total-price">0 DT</div>
                    <p>Cette estimation est indicative et peut varier selon l'état exact des lieux.</p>
                    
                    <div class="price-details" id="price-details">
                        <!-- Price breakdown will be inserted here -->
                    </div>
                </div>
                
                <div class="nav-buttons">
                    <button type="button" class="btn btn-outline prev-btn">Précédent</button>
                    <button type="button" class="btn btn-secondary" id="restart-btn">Nouvelle Estimation</button>
                </div>
            </div>
        </form>
    </div>

    <script>
        // Store user selections
        const userSelections = {
            service: 'fin-chantier',
            type: '',
            facade: '',
            facadeType: '',
            hauteur: 0,
            largeur: 0,
            surface: 0,
            prios: 0,
            rideaux: 0,
            chambres: 0,
            sallesDeBain: 0,
            espaceCouvert: 0,
            espaceExterieur: 0,
            essentielsType: '',
            places: 0,
            nbRideaux: 0,
            metrageRideaux: 0,
            nbTapis: 0,
            metrageTapis: 0,
            tissuType: '',
            nbPanneaux: 0
        };
        
        // DOM elements
        const formSteps = document.querySelectorAll('.form-step');
        const progressSteps = document.querySelectorAll('.progress-step');
        const nextBtns = document.querySelectorAll('.next-btn');
        const prevBtns = document.querySelectorAll('.prev-btn');
        const restartBtn = document.getElementById('restart-btn');
        
        // Current step tracker
        let currentStep = 0;
        
        // Initialize the form
        function initForm() {
            // Next button event
            document.addEventListener('click', function(e) {
                if (e.target.classList.contains('next-btn')) {
                    // Validate current step before proceeding
                    if (validateStep(currentStep)) {
                        // Process current step data
                        processStep(currentStep);
                        
                        // Move to next step
                        currentStep++;
                        updateForm();
                    }
                }
            });
            
            // Previous button event
            document.addEventListener('click', function(e) {
                if (e.target.classList.contains('prev-btn')) {
                    currentStep--;
                    updateForm();
                }
            });
            
            // Restart button event
            restartBtn.addEventListener('click', resetForm);
            
            // Option card selection
            document.addEventListener('click', function(e) {
                if (e.target.closest('.option-card')) {
                    const card = e.target.closest('.option-card');
                    const parent = card.closest('.form-group') || card.closest('.btn-group');
                    if (parent) {
                        const siblings = parent.querySelectorAll('.option-card');
                        siblings.forEach(sib => sib.classList.remove('selected'));
                        card.classList.add('selected');
                        
                        // Store the selection based on which step we're on
                        if (currentStep === 0) {
                            userSelections.service = card.dataset.value;
                        } else if (currentStep === 1) {
                            if (userSelections.service === 'fin-chantier') {
                                userSelections.type = card.dataset.value;
                            } else if (userSelections.service === 'facades-vitres') {
                                userSelections.facadeType = card.dataset.value;
                            } else if (userSelections.service === 'essentiels-maison') {
                                userSelections.essentielsType = card.dataset.value;
                            }
                        } else if (currentStep === 2) {
                            if (document.getElementById('facade-question')) {
                                userSelections.facade = card.dataset.value;
                            } else if (document.getElementById('tissu-type-question')) {
                                userSelections.tissuType = card.dataset.value;
                            }
                        }
                    }
                }
            });
        }
        
        // Update form display based on current step
        function updateForm() {
            // Hide all steps
            formSteps.forEach(step => {
                step.classList.remove('active');
            });
            
            // Show current step
            formSteps[currentStep].classList.add('active');
            
            // Update progress bar
            progressSteps.forEach((step, idx) => {
                if (idx < currentStep) {
                    step.classList.add('completed');
                    step.classList.remove('active');
                } else if (idx === currentStep) {
                    step.classList.add('active');
                    step.classList.remove('completed');
                } else {
                    step.classList.remove('active', 'completed');
                }
            });
            
            // Dynamically generate steps based on service and previous answers
            if (currentStep === 1) {
                generateStep2();
            } else if (currentStep === 2) {
                generateStep3();
            } else if (currentStep === 3) {
                generateStep4();
            } else if (currentStep === 4) {
                calculatePrice();
            }
        }
        
        // Validate current step before proceeding
        function validateStep(step) {
            if (step === 0) {
                return true; // Service is always selected by default
            } else if (step === 1) {
                if (userSelections.service === 'fin-chantier') {
                    if (!userSelections.type) {
                        showError('Veuillez sélectionner un type de chantier');
                        return false;
                    }
                } else if (userSelections.service === 'facades-vitres') {
                    if (!userSelections.facadeType) {
                        showError('Veuillez sélectionner un type de façade');
                        return false;
                    }
                } else if (userSelections.service === 'essentiels-maison') {
                    if (!userSelections.essentielsType) {
                        showError('Veuillez sélectionner un type de service');
                        return false;
                    }
                }
                hideError();
                return true;
            } else if (step === 2) {
                if (userSelections.service === 'fin-chantier' && userSelections.type === 'commercial') {
                    if (document.getElementById('facade-question')) {
                        if (!userSelections.facade) {
                            showError('Veuillez sélectionner une option pour la façade');
                            return false;
                        }
                    } else if (document.getElementById('facade-dimensions')) {
                        const hauteur = parseFloat(document.getElementById('hauteur').value);
                        const largeur = parseFloat(document.getElementById('largeur').value);
                        if (hauteur <= 0 || largeur <= 0) {
                            showError('Veuillez spécifier des dimensions valides pour la façade');
                            return false;
                        }
                    } else if (document.getElementById('prios-rideaux')) {
                        // No validation needed for counters (default to 0)
                    }
                } else if (userSelections.service === 'essentiels-maison' && userSelections.essentielsType === 'tapis') {
                    if (document.getElementById('tissu-type-question')) {
                        if (!userSelections.tissuType) {
                            showError('Veuillez sélectionner un type de tissu');
                            return false;
                        }
                    }
                }
                hideError();
                return true;
            } else if (step === 3) {
                if (userSelections.service === 'fin-chantier') {
                    if (userSelections.type === 'commercial') {
                        const surface = parseFloat(document.getElementById('surface').value);
                        if (surface <= 0) {
                            showError('Veuillez spécifier une surface valide');
                            return false;
                        }
                    } else {
                        const chambres = parseInt(document.getElementById('chambres').textContent);
                        const sallesDeBain = parseInt(document.getElementById('salles-de-bain').textContent);
                        if (chambres < 0 || sallesDeBain < 0) {
                            showError('Veuillez spécifier des valeurs valides pour les chambres et salles de bain');
                            return false;
                        }
                    }
                } else if (userSelections.service === 'essentiels-maison') {
                    if (userSelections.essentielsType === 'salons') {
                        const places = parseInt(document.getElementById('places').textContent);
                        if (places <= 0) {
                            showError('Veuillez spécifier un nombre de places valide');
                            return false;
                        }
                    } else if (userSelections.essentielsType === 'rideaux') {
                        const nbRideaux = parseInt(document.getElementById('nb-rideaux').textContent);
                        const metrage = parseFloat(document.getElementById('metrage-rideaux').value);
                        if (nbRideaux <= 0 || metrage <= 0) {
                            showError('Veuillez spécifier des valeurs valides pour les rideaux');
                            return false;
                        }
                    } else if (userSelections.essentielsType === 'tapis') {
                        const nbTapis = parseInt(document.getElementById('nb-tapis').textContent);
                        const metrage = parseFloat(document.getElementById('metrage-tapis').value);
                        if (nbTapis <= 0 || metrage <= 0) {
                            showError('Veuillez spécifier des valeurs valides pour les tapis');
                            return false;
                        }
                    }
                } else if (userSelections.service === 'panneaux-solaires') {
                    const nbPanneaux = parseInt(document.getElementById('nb-panneaux').textContent);
                    if (nbPanneaux <= 0) {
                        showError('Veuillez spécifier un nombre valide de panneaux');
                        return false;
                    }
                }
                hideError();
                return true;
            }
            return true;
        }
        
        // Show error message
        function showError(message) {
            let errorDiv = document.querySelector('.form-step.active .error-message');
            if (!errorDiv) {
                errorDiv = document.createElement('div');
                errorDiv.className = 'error-message';
                document.querySelector('.form-step.active').appendChild(errorDiv);
            }
            errorDiv.textContent = message;
            errorDiv.style.display = 'block';
        }
        
        // Hide error message
        function hideError() {
            const errorDiv = document.querySelector('.form-step.active .error-message');
            if (errorDiv) {
                errorDiv.style.display = 'none';
            }
        }
        
        // Process and store data from current step
        function processStep(step) {
            if (step === 1) {
                // No specific processing needed for step 1
            } else if (step === 2) {
                if (userSelections.service === 'fin-chantier' && userSelections.type === 'commercial') {
                    if (document.getElementById('facade-dimensions')) {
                        userSelections.hauteur = parseFloat(document.getElementById('hauteur').value);
                        userSelections.largeur = parseFloat(document.getElementById('largeur').value);
                    } else if (document.getElementById('prios-rideaux')) {
                        userSelections.prios = parseInt(document.getElementById('prios').textContent);
                        userSelections.rideaux = parseInt(document.getElementById('rideaux').textContent);
                    }
                }
            } else if (step === 3) {
                if (userSelections.service === 'fin-chantier') {
                    if (userSelections.type === 'commercial') {
                        userSelections.surface = parseFloat(document.getElementById('surface').value);
                    } else {
                        userSelections.chambres = parseInt(document.getElementById('chambres').textContent);
                        userSelections.sallesDeBain = parseInt(document.getElementById('salles-de-bain').textContent);
                        userSelections.espaceCouvert = parseFloat(document.getElementById('espace-couvert').value);
                        userSelections.espaceExterieur = parseFloat(document.getElementById('espace-exterieur').value);
                    }
                } else if (userSelections.service === 'essentiels-maison') {
                    if (userSelections.essentielsType === 'salons') {
                        userSelections.places = parseInt(document.getElementById('places').textContent);
                    } else if (userSelections.essentielsType === 'rideaux') {
                        userSelections.nbRideaux = parseInt(document.getElementById('nb-rideaux').textContent);
                        userSelections.metrageRideaux = parseFloat(document.getElementById('metrage-rideaux').value);
                    } else if (userSelections.essentielsType === 'tapis') {
                        userSelections.nbTapis = parseInt(document.getElementById('nb-tapis').textContent);
                        userSelections.metrageTapis = parseFloat(document.getElementById('metrage-tapis').value);
                    }
                } else if (userSelections.service === 'panneaux-solaires') {
                    userSelections.nbPanneaux = parseInt(document.getElementById('nb-panneaux').textContent);
                } else if (userSelections.service === 'facades-vitres') {
                    if (userSelections.facadeType === 'normal') {
                        userSelections.hauteur = parseFloat(document.getElementById('hauteur').value);
                        userSelections.largeur = parseFloat(document.getElementById('largeur').value);
                    } else {
                        userSelections.prios = parseInt(document.getElementById('prios').textContent);
                        userSelections.rideaux = parseInt(document.getElementById('rideaux').textContent);
                    }
                }
            }
        }
        
        // Generate step 2 content based on service selection
        function generateStep2() {
            const step2 = document.getElementById('step-2');
            step2.innerHTML = '';
            
            if (userSelections.service === 'fin-chantier') {
                step2.innerHTML = `
                    <h2>Quel type de chantier?</h2>
                    <div class="form-group">
                        <div class="btn-group">
                            <div class="option-card" data-value="commercial">
                                <h3>Commercial</h3>
                                <p>Bureaux, magasins, espaces professionnels</p>
                            </div>
                            <div class="option-card" data-value="maison">
                                <h3>Maison</h3>
                                <p>Résidence privée, appartement</p>
                            </div>
                        </div>
                        <div class="error-message">Veuillez sélectionner un type de chantier</div>
                    </div>
                    <div class="nav-buttons">
                        <button type="button" class="btn btn-outline prev-btn">Précédent</button>
                        <button type="button" class="btn btn-primary next-btn">Suivant</button>
                    </div>
                `;
            } else if (userSelections.service === 'facades-vitres') {
                step2.innerHTML = `
                    <h2>Quel type de façade?</h2>
                    <div class="form-group">
                        <div class="btn-group">
                            <div class="option-card" data-value="normal">
                                <h3>Façade Normale</h3>
                                <p>Surface standard</p>
                            </div>
                            <div class="option-card" data-value="alucobond">
                                <h3>Façade ALUCOBOND</h3>
                                <p>Surface spéciale</p>
                            </div>
                        </div>
                        <div class="error-message">Veuillez sélectionner un type de façade</div>
                    </div>
                    <div class="nav-buttons">
                        <button type="button" class="btn btn-outline prev-btn">Précédent</button>
                        <button type="button" class="btn btn-primary next-btn">Suivant</button>
                    </div>
                `;
            } else if (userSelections.service === 'essentiels-maison') {
                step2.innerHTML = `
                    <h2>Quel type de service?</h2>
                    <div class="form-group">
                        <div class="btn-group">
                            <div class="option-card" data-value="salons">
                                <h3>Salons</h3>
                                <p>Nettoyage de salons</p>
                            </div>
                            <div class="option-card" data-value="rideaux">
                                <h3>Rideaux</h3>
                                <p>Nettoyage de rideaux</p>
                            </div>
                            <div class="option-card" data-value="tapis">
                                <h3>Tapis</h3>
                                <p>Nettoyage de tapis</p>
                            </div>
                        </div>
                        <div class="error-message">Veuillez sélectionner un type de service</div>
                    </div>
                    <div class="nav-buttons">
                        <button type="button" class="btn btn-outline prev-btn">Précédent</button>
                        <button type="button" class="btn btn-primary next-btn">Suivant</button>
                    </div>
                `;
            } else if (userSelections.service === 'panneaux-solaires') {
                step2.innerHTML = `
                    <h2>Nombre de panneaux solaires</h2>
                    <div class="form-group">
                        <label>Nombre de panneaux à nettoyer</label>
                        <div class="counter">
                            <button type="button" class="counter-btn" id="nb-panneaux-minus">-</button>
                            <span class="counter-value" id="nb-panneaux">0</span>
                            <button type="button" class="counter-btn" id="nb-panneaux-plus">+</button>
                        </div>
                        <div class="error-message">Veuillez spécifier un nombre valide de panneaux</div>
                    </div>
                    <div class="nav-buttons">
                        <button type="button" class="btn btn-outline prev-btn">Précédent</button>
                        <button type="button" class="btn btn-primary next-btn">Voir l'estimation</button>
                    </div>
                `;
                
                // Add event listeners for counter
                setTimeout(() => {
                    setupCounter('nb-panneaux');
                }, 10);
            }
        }
        
        // Generate step 3 content based on previous answers
        function generateStep3() {
            const step3 = document.getElementById('step-3');
            step3.innerHTML = '';
            
            if (userSelections.service === 'fin-chantier') {
                if (userSelections.type === 'commercial') {
                    step3.innerHTML = `
                        <h2>Nettoyage avec façade?</h2>
                        <div class="form-group" id="facade-question">
                            <div class="btn-group">
                                <div class="option-card" data-value="oui">
                                    <h3>Oui</h3>
                                    <p>Nettoyage de façade inclus</p>
                                </div>
                                <div class="option-card" data-value="non">
                                    <h3>Non</h3>
                                    <p>Pas de nettoyage de façade nécessaire</p>
                                </div>
                            </div>
                            <div class="error-message">Veuillez sélectionner une option pour la façade</div>
                        </div>
                        <div class="nav-buttons">
                            <button type="button" class="btn btn-outline prev-btn">Précédent</button>
                            <button type="button" class="btn btn-primary next-btn">Suivant</button>
                        </div>
                    `;
                } else {
                    step3.innerHTML = `
                        <h2>Détails de la maison</h2>
                        <div class="form-group">
                            <label>Nombre de chambres</label>
                            <div class="counter">
                                <button type="button" class="counter-btn" id="chambres-minus">-</button>
                                <span class="counter-value" id="chambres">0</span>
                                <button type="button" class="counter-btn" id="chambres-plus">+</button>
                            </div>
                        </div>
                        <div class="form-group">
                            <label>Nombre de salles de bains</label>
                            <div class="counter">
                                <button type="button" class="counter-btn" id="salles-de-bain-minus">-</button>
                                <span class="counter-value" id="salles-de-bain">0</span>
                                <button type="button" class="counter-btn" id="salles-de-bain-plus">+</button>
                            </div>
                        </div>
                        <div class="nav-buttons">
                            <button type="button" class="btn btn-outline prev-btn">Précédent</button>
                            <button type="button" class="btn btn-primary next-btn">Suivant</button>
                        </div>
                    `;
                    
                    // Add event listeners for counters
                    setTimeout(() => {
                        setupCounter('chambres');
                        setupCounter('salles-de-bain');
                    }, 10);
                }
            } else if (userSelections.service === 'facades-vitres') {
                if (userSelections.facadeType === 'normal') {
                    step3.innerHTML = `
                        <h2>Dimensions de la façade</h2>
                        <div class="form-group">
                            <label for="hauteur">Hauteur (mètres)</label>
                            <input type="range" id="hauteur" class="range-slider" min="1" max="50" value="5" step="0.5">
                            <div class="range-value" id="hauteur-value">5 m</div>
                        </div>
                        <div class="form-group">
                            <label for="largeur">Largeur (mètres)</label>
                            <input type="range" id="largeur" class="range-slider" min="1" max="50" value="5" step="0.5">
                            <div class="range-value" id="largeur-value">5 m</div>
                        </div>
                        <div class="nav-buttons">
                            <button type="button" class="btn btn-outline prev-btn">Précédent</button>
                            <button type="button" class="btn btn-primary next-btn">Voir l'estimation</button>
                        </div>
                    `;
                    
                    // Add event listeners for sliders
                    setTimeout(() => {
                        const hauteurSlider = document.getElementById('hauteur');
                        const largeurSlider = document.getElementById('largeur');
                        const hauteurValue = document.getElementById('hauteur-value');
                        const largeurValue = document.getElementById('largeur-value');
                        
                        hauteurSlider.addEventListener('input', () => {
                            hauteurValue.textContent = `${hauteurSlider.value} m`;
                        });
                        
                        largeurSlider.addEventListener('input', () => {
                            largeurValue.textContent = `${largeurSlider.value} m`;
                        });
                    }, 10);
                } else {
                    step3.innerHTML = `
                        <h2>Éléments supplémentaires</h2>
                        <div class="form-group">
                            <label>Nombre de prios</label>
                            <div class="counter">
                                <button type="button" class="counter-btn" id="prios-minus">-</button>
                                <span class="counter-value" id="prios">0</span>
                                <button type="button" class="counter-btn" id="prios-plus">+</button>
                            </div>
                        </div>
                        <div class="form-group">
                            <label>Nombre de rideaux métalliques</label>
                            <div class="counter">
                                <button type="button" class="counter-btn" id="rideaux-minus">-</button>
                                <span class="counter-value" id="rideaux">0</span>
                                <button type="button" class="counter-btn" id="rideaux-plus">+</button>
                            </div>
                        </div>
                        <div class="nav-buttons">
                            <button type="button" class="btn btn-outline prev-btn">Précédent</button>
                            <button type="button" class="btn btn-primary next-btn">Voir l'estimation</button>
                        </div>
                    `;
                    
                    // Add event listeners for counters
                    setTimeout(() => {
                        setupCounter('prios');
                        setupCounter('rideaux');
                    }, 10);
                }
            } else if (userSelections.service === 'essentiels-maison') {
                if (userSelections.essentielsType === 'salons') {
                    step3.innerHTML = `
                        <h2>Nombre de places</h2>
                        <div class="form-group">
                            <label>Nombre total de places</label>
                            <div class="counter">
                                <button type="button" class="counter-btn" id="places-minus">-</button>
                                <span class="counter-value" id="places">0</span>
                                <button type="button" class="counter-btn" id="places-plus">+</button>
                            </div>
                            <div class="error-message">Veuillez spécifier un nombre de places valide</div>
                        </div>
                        <div class="nav-buttons">
                            <button type="button" class="btn btn-outline prev-btn">Précédent</button>
                            <button type="button" class="btn btn-primary next-btn">Voir l'estimation</button>
                        </div>
                    `;
                    
                    // Add event listeners for counter
                    setTimeout(() => {
                        setupCounter('places');
                    }, 10);
                } else if (userSelections.essentielsType === 'rideaux') {
                    step3.innerHTML = `
                        <h2>Détails des rideaux</h2>
                        <div class="form-group">
                            <label>Nombre de rideaux</label>
                            <div class="counter">
                                <button type="button" class="counter-btn" id="nb-rideaux-minus">-</button>
                                <span class="counter-value" id="nb-rideaux">0</span>
                                <button type="button" class="counter-btn" id="nb-rideaux-plus">+</button>
                            </div>
                        </div>
                        <div class="form-group">
                            <label for="metrage-rideaux">Métrage total (m²)</label>
                            <input type="range" id="metrage-rideaux" class="range-slider" min="1" max="100" value="10" step="1">
                            <div class="range-value" id="metrage-rideaux-value">10 m²</div>
                        </div>
                        <div class="nav-buttons">
                            <button type="button" class="btn btn-outline prev-btn">Précédent</button>
                            <button type="button" class="btn btn-primary next-btn">Voir l'estimation</button>
                        </div>
                    `;
                    
                    // Add event listeners for counter and slider
                    setTimeout(() => {
                        setupCounter('nb-rideaux');
                        
                        const metrageSlider = document.getElementById('metrage-rideaux');
                        const metrageValue = document.getElementById('metrage-rideaux-value');
                        
                        metrageSlider.addEventListener('input', () => {
                            metrageValue.textContent = `${metrageSlider.value} m²`;
                        });
                    }, 10);
                } else if (userSelections.essentielsType === 'tapis') {
                    step3.innerHTML = `
                        <h2>Type de tissu</h2>
                        <div class="form-group" id="tissu-type-question">
                            <div class="btn-group">
                                <div class="option-card" data-value="aaloucha">
                                    <h3>Aaloucha</h3>
                                    <p>Tissu de type Aaloucha</p>
                                </div>
                                <div class="option-card" data-value="normal">
                                    <h3>Normal</h3>
                                    <p>Tissu standard</p>
                                </div>
                            </div>
                            <div class="error-message">Veuillez sélectionner un type de tissu</div>
                        </div>
                        <div class="nav-buttons">
                            <button type="button" class="btn btn-outline prev-btn">Précédent</button>
                            <button type="button" class="btn btn-primary next-btn">Suivant</button>
                        </div>
                    `;
                }
            } else if (userSelections.service === 'panneaux-solaires') {
                // Skip to results for panneaux solaires
                currentStep = 4;
                updateForm();
                return;
            }
        }
        
        // Generate step 4 content based on previous answers
        function generateStep4() {
            const step4 = document.getElementById('step-4');
            step4.innerHTML = '';
            
            if (userSelections.service === 'fin-chantier') {
                if (userSelections.type === 'commercial') {
                    if (userSelections.facade === 'oui') {
                        if (userSelections.facadeType === 'normal') {
                            step4.innerHTML = `
                                <h2>Dimensions de la façade</h2>
                                <div class="form-group">
                                    <label for="hauteur">Hauteur (mètres)</label>
                                    <input type="range" id="hauteur" class="range-slider" min="1" max="50" value="5" step="0.5">
                                    <div class="range-value" id="hauteur-value">5 m</div>
                                </div>
                                <div class="form-group">
                                    <label for="largeur">Largeur (mètres)</label>
                                    <input type="range" id="largeur" class="range-slider" min="1" max="50" value="5" step="0.5">
                                    <div class="range-value" id="largeur-value">5 m</div>
                                </div>
                                <div class="nav-buttons">
                                    <button type="button" class="btn btn-outline prev-btn">Précédent</button>
                                    <button type="button" class="btn btn-primary next-btn">Suivant</button>
                                </div>
                            `;
                            
                            // Add event listeners for sliders
                            setTimeout(() => {
                                const hauteurSlider = document.getElementById('hauteur');
                                const largeurSlider = document.getElementById('largeur');
                                const hauteurValue = document.getElementById('hauteur-value');
                                const largeurValue = document.getElementById('largeur-value');
                                
                                hauteurSlider.addEventListener('input', () => {
                                    hauteurValue.textContent = `${hauteurSlider.value} m`;
                                });
                                
                                largeurSlider.addEventListener('input', () => {
                                    largeurValue.textContent = `${largeurSlider.value} m`;
                                });
                            }, 10);
                        } else {
                            step4.innerHTML = `
                                <h2>Éléments supplémentaires</h2>
                                <div class="form-group">
                                    <label>Nombre de prios</label>
                                    <div class="counter">
                                        <button type="button" class="counter-btn" id="prios-minus">-</button>
                                        <span class="counter-value" id="prios">0</span>
                                        <button type="button" class="counter-btn" id="prios-plus">+</button>
                                    </div>
                                </div>
                                <div class="form-group">
                                    <label>Nombre de rideaux métalliques</label>
                                    <div class="counter">
                                        <button type="button" class="counter-btn" id="rideaux-minus">-</button>
                                        <span class="counter-value" id="rideaux">0</span>
                                        <button type="button" class="counter-btn" id="rideaux-plus">+</button>
                                    </div>
                                </div>
                                <div class="nav-buttons">
                                    <button type="button" class="btn btn-outline prev-btn">Précédent</button>
                                    <button type="button" class="btn btn-primary next-btn">Suivant</button>
                                </div>
                            `;
                            
                            // Add event listeners for counters
                            setTimeout(() => {
                                setupCounter('prios');
                                setupCounter('rideaux');
                            }, 10);
                        }
                    } else {
                        step4.innerHTML = `
                            <h2>Surface du chantier</h2>
                            <div class="form-group">
                                <label for="surface">Surface totale à nettoyer (m²)</label>
                                <input type="range" id="surface" class="range-slider" min="10" max="1000" value="100" step="10">
                                <div class="range-value" id="surface-value">100 m²</div>
                            </div>
                            <div class="nav-buttons">
                                <button type="button" class="btn btn-outline prev-btn">Précédent</button>
                                <button type="button" class="btn btn-primary next-btn">Voir l'estimation</button>
                            </div>
                        `;
                        
                        // Add event listener for slider
                        setTimeout(() => {
                            const surfaceSlider = document.getElementById('surface');
                            const surfaceValue = document.getElementById('surface-value');
                            
                            surfaceSlider.addEventListener('input', () => {
                                surfaceValue.textContent = `${surfaceSlider.value} m²`;
                            });
                        }, 10);
                    }
                } else {
                    step4.innerHTML = `
                        <h2>Surface à nettoyer</h2>
                        <div class="form-group">
                            <label for="espace-couvert">Espace couvert (m²)</label>
                            <input type="range" id="espace-couvert" class="range-slider" min="0" max="500" value="100" step="5">
                            <div class="range-value" id="espace-couvert-value">100 m²</div>
                        </div>
                        <div class="form-group">
                            <label for="espace-exterieur">Espace extérieur (m²)</label>
                            <input type="range" id="espace-exterieur" class="range-slider" min="0" max="500" value="0" step="5">
                            <div class="range-value" id="espace-exterieur-value">0 m²</div>
                        </div>
                        <div class="nav-buttons">
                            <button type="button" class="btn btn-outline prev-btn">Précédent</button>
                            <button type="button" class="btn btn-primary next-btn">Voir l'estimation</button>
                        </div>
                    `;
                    
                    // Add event listeners for sliders
                    setTimeout(() => {
                        const couvertSlider = document.getElementById('espace-couvert');
                        const exterieurSlider = document.getElementById('espace-exterieur');
                        const couvertValue = document.getElementById('espace-couvert-value');
                        const exterieurValue = document.getElementById('espace-exterieur-value');
                        
                        couvertSlider.addEventListener('input', () => {
                            couvertValue.textContent = `${couvertSlider.value} m²`;
                        });
                        
                        exterieurSlider.addEventListener('input', () => {
                            exterieurValue.textContent = `${exterieurSlider.value} m²`;
                        });
                    }, 10);
                }
            } else if (userSelections.service === 'essentiels-maison' && userSelections.essentielsType === 'tapis') {
                step4.innerHTML = `
                    <h2>Détails des tapis</h2>
                    <div class="form-group">
                        <label>Nombre de tapis</label>
                        <div class="counter">
                            <button type="button" class="counter-btn" id="nb-tapis-minus">-</button>
                            <span class="counter-value" id="nb-tapis">0</span>
                            <button type="button" class="counter-btn" id="nb-tapis-plus">+</button>
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="metrage-tapis">Métrage total (m²)</label>
                        <input type="range" id="metrage-tapis" class="range-slider" min="1" max="100" value="10" step="1">
                        <div class="range-value" id="metrage-tapis-value">10 m²</div>
                    </div>
                    <div class="nav-buttons">
                        <button type="button" class="btn btn-outline prev-btn">Précédent</button>
                        <button type="button" class="btn btn-primary next-btn">Voir l'estimation</button>
                    </div>
                `;
                
                // Add event listeners for counter and slider
                setTimeout(() => {
                    setupCounter('nb-tapis');
                    
                    const metrageSlider = document.getElementById('metrage-tapis');
                    const metrageValue = document.getElementById('metrage-tapis-value');
                    
                    metrageSlider.addEventListener('input', () => {
                        metrageValue.textContent = `${metrageSlider.value} m²`;
                    });
                }, 10);
            } else {
                // Skip to results for other services
                currentStep = 4;
                updateForm();
                return;
            }
        }
        
        // Calculate the final price
        function calculatePrice() {
            let total = 0;
            let detailsHTML = '';
            
            if (userSelections.service === 'fin-chantier') {
                if (userSelections.type === 'commercial') {
                    // Calculate commercial cleaning cost (8 DT/m²)
                    const surfaceCost = userSelections.surface * 8;
                    total += surfaceCost;
                    detailsHTML += `
                        <div class="detail-item">
                            <span>Nettoyage commercial (${userSelections.surface} m² × 8 DT)</span>
                            <span>${surfaceCost} DT</span>
                        </div>
                    `;
                    
                    // Calculate facade cost if applicable
                    if (userSelections.facade === 'oui') {
                        const facadeArea = userSelections.hauteur * userSelections.largeur;
                        
                        if (userSelections.facadeType === 'normal') {
                            const facadeCost = facadeArea * 10;
                            total += facadeCost;
                            detailsHTML += `
                                <div class="detail-item">
                                    <span>Nettoyage façade normale (${facadeArea} m² × 10 DT)</span>
                                    <span>${facadeCost} DT</span>
                                </div>
                            `;
                        } else {
                            const facadeCost = facadeArea * 20;
                            total += facadeCost;
                            detailsHTML += `
                                <div class="detail-item">
                                    <span>Nettoyage façade ALUCOBOND (${facadeArea} m² × 20 DT)</span>
                                    <span>${facadeCost} DT</span>
                                </div>
                            `;
                            
                            // Add prios and rideaux cost
                            const priosCost = userSelections.prios * 50;
                            const rideauxCost = userSelections.rideaux * 30;
                            total += priosCost + rideauxCost;
                            
                            detailsHTML += `
                                <div class="detail-item">
                                    <span>Prios (${userSelections.prios} × 50 DT)</span>
                                    <span>${priosCost} DT</span>
                                </div>
                                <div class="detail-item">
                                    <span>Rideaux métalliques (${userSelections.rideaux} × 30 DT)</span>
                                    <span>${rideauxCost} DT</span>
                                </div>
                            `;
                        }
                    }
                } else {
                    // For maison, we don't calculate price but show informational details
                    detailsHTML = `
                        <div class="detail-item">
                            <span>Chambres</span>
                            <span>${userSelections.chambres}</span>
                        </div>
                        <div class="detail-item">
                            <span>Salles de bain</span>
                            <span>${userSelections.sallesDeBain}</span>
                        </div>
                        <div class="detail-item">
                            <span>Espace couvert</span>
                            <span>${userSelections.espaceCouvert} m²</span>
                        </div>
                        <div class="detail-item">
                            <span>Espace extérieur</span>
                            <span>${userSelections.espaceExterieur} m²</span>
                        </div>
                        <div class="detail-item detail-total">
                            <span>Prix</span>
                            <span>Sur devis personnalisé</span>
                        </div>
                    `;
                    
                    // For maison, show a message instead of a price
                    document.getElementById('total-price').textContent = "Sur devis";
                    document.querySelector('.result-card p').textContent = "Nous vous contacterons pour un devis personnalisé";
                }
            } else if (userSelections.service === 'facades-vitres') {
                if (userSelections.facadeType === 'normal') {
                    const facadeArea = userSelections.hauteur * userSelections.largeur;
                    const facadeCost = facadeArea * 10;
                    total += facadeCost;
                    detailsHTML += `
                        <div class="detail-item">
                            <span>Nettoyage façade normale (${facadeArea} m² × 10 DT)</span>
                            <span>${facadeCost} DT</span>
                        </div>
                    `;
                } else {
                    const facadeArea = userSelections.hauteur * userSelections.largeur;
                    const facadeCost = facadeArea * 20;
                    total += facadeCost;
                    detailsHTML += `
                        <div class="detail-item">
                            <span>Nettoyage façade ALUCOBOND (${facadeArea} m² × 20 DT)</span>
                            <span>${facadeCost} DT</span>
                        </div>
                    `;
                    
                    // Add prios and rideaux cost
                    const priosCost = userSelections.prios * 50;
                    const rideauxCost = userSelections.rideaux * 30;
                    total += priosCost + rideauxCost;
                    
                    detailsHTML += `
                        <div class="detail-item">
                            <span>Prios (${userSelections.prios} × 50 DT)</span>
                            <span>${priosCost} DT</span>
                        </div>
                        <div class="detail-item">
                            <span>Rideaux métalliques (${userSelections.rideaux} × 30 DT)</span>
                            <span>${rideauxCost} DT</span>
                        </div>
                    `;
                }
            } else if (userSelections.service === 'essentiels-maison') {
                if (userSelections.essentielsType === 'salons') {
                    const salonCost = userSelections.places * 15;
                    total += salonCost;
                    detailsHTML += `
                        <div class="detail-item">
                            <span>Nettoyage salons (${userSelections.places} places × 15 DT)</span>
                            <span>${salonCost} DT</span>
                        </div>
                    `;
                } else if (userSelections.essentielsType === 'rideaux') {
                    const rideauxCost = userSelections.metrageRideaux * 5;
                    total += rideauxCost;
                    detailsHTML += `
                        <div class="detail-item">
                            <span>Nettoyage rideaux (${userSelections.metrageRideaux} m² × 5 DT)</span>
                            <span>${rideauxCost} DT</span>
                        </div>
                    `;
                } else if (userSelections.essentielsType === 'tapis') {
                    const rate = userSelections.tissuType === 'aaloucha' ? 6 : 5;
                    const tapisCost = userSelections.metrageTapis * rate;
                    total += tapisCost;
                    detailsHTML += `
                        <div class="detail-item">
                            <span>Nettoyage tapis (${userSelections.metrageTapis} m² × ${rate} DT)</span>
                            <span>${tapisCost} DT</span>
                        </div>
                    `;
                }
            } else if (userSelections.service === 'panneaux-solaires') {
                const panneauxCost = userSelections.nbPanneaux * 5;
                total += panneauxCost;
                detailsHTML += `
                    <div class="detail-item">
                        <span>Nettoyage panneaux solaires (${userSelections.nbPanneaux} × 5 DT)</span>
                        <span>${panneauxCost} DT</span>
                    </div>
                `;
            }
            
            // Update the price and details
            if (!(userSelections.service === 'fin-chantier' && userSelections.type === 'maison')) {
                document.getElementById('total-price').textContent = `${total} DT`;
                detailsHTML += `
                    <div class="detail-item detail-total">
                        <span>Total</span>
                        <span>${total} DT</span>
                    </div>
                `;
            }
            document.getElementById('price-details').innerHTML = detailsHTML;
        }
        
        // Helper function to setup counters
        function setupCounter(id) {
            const minusBtn = document.getElementById(`${id}-minus`);
            const plusBtn = document.getElementById(`${id}-plus`);
            const valueElement = document.getElementById(id);
            
            minusBtn.addEventListener('click', () => {
                let value = parseInt(valueElement.textContent);
                if (value > 0) {
                    value--;
                    valueElement.textContent = value;
                }
            });
            
            plusBtn.addEventListener('click', () => {
                let value = parseInt(valueElement.textContent);
                value++;
                valueElement.textContent = value;
            });
        }
        
        // Reset the form to initial state
        function resetForm() {
            // Reset user selections
            for (let key in userSelections) {
                if (key === 'service') {
                    userSelections[key] = 'fin-chantier';
                } else if (key === 'hauteur' || key === 'largeur') {
                    userSelections[key] = 5;
                } else {
                    userSelections[key] = '';
                }
            }
            
            // Reset to first step
            currentStep = 0;
            updateForm();
            
            // Re-select the default option in step 1
            const defaultOption = document.querySelector('.option-card[data-value="fin-chantier"]');
            if (defaultOption) {
                const siblings = defaultOption.parentElement.querySelectorAll('.option-card');
                siblings.forEach(sib => sib.classList.remove('selected'));
                defaultOption.classList.add('selected');
            }
        }
        
        // Initialize the form when page loads
        document.addEventListener('DOMContentLoaded', initForm);
    </script>
</body>
</html>