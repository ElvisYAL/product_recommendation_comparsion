document.addEventListener('DOMContentLoaded', () => {
    // Animation Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-in');
    animatedElements.forEach(el => observer.observe(el));

    // Equalize Heights for Workflow Blocks AND Internal Cards
    function equalizeWorkflowHeights() {
        // Cost Calc Logic (keep existing)
        const gcpTotalEl = document.getElementById('gcp-total');
        if (gcpTotalEl) {
            // Logic is handled by updateCost but we can ensure it's triggered
        }

        const gcpCol = document.querySelector('.gcp-col');
        const awsCol = document.querySelector('.aws-col');

        if (!gcpCol || !awsCol) return;

        // 1. Equalize Main Blocks
        const gcpBlocks = gcpCol.querySelectorAll('.diagram-block');
        const awsBlocks = awsCol.querySelectorAll('.diagram-block');

        // Reset
        gcpBlocks.forEach(b => b.style.height = 'auto');
        awsBlocks.forEach(b => b.style.height = 'auto');

        if (gcpBlocks.length === awsBlocks.length) {
            for (let i = 0; i < gcpBlocks.length; i++) {
                const h1 = gcpBlocks[i].offsetHeight;
                const h2 = awsBlocks[i].offsetHeight;
                const maxHeight = Math.max(h1, h2);

                gcpBlocks[i].style.height = `${maxHeight}px`;
                awsBlocks[i].style.height = `${maxHeight}px`;
            }
        }

        // 2. Equalize Internal "Import Data Card" heights specifically
        const gcpImport = gcpCol.querySelector('.import-data-card');
        const awsImport = awsCol.querySelector('.import-data-card');

        if (gcpImport && awsImport) {
            gcpImport.style.height = 'auto';
            awsImport.style.height = 'auto';

            const maxImportHeight = Math.max(gcpImport.offsetHeight, awsImport.offsetHeight);
            gcpImport.style.height = `${maxImportHeight}px`;
            awsImport.style.height = `${maxImportHeight}px`;
        }

        // 3. Equalize Internal "Prediction Flow" heights AND Step Boxes
        const gcpFlow = gcpCol.querySelector('.prediction-flow-container');
        const awsFlow = awsCol.querySelector('.prediction-flow-container');

        if (gcpFlow && awsFlow) {
            // Align container first
            gcpFlow.style.height = 'auto';
            awsFlow.style.height = 'auto';
            const maxFlowHeight = Math.max(gcpFlow.offsetHeight, awsFlow.offsetHeight);
            gcpFlow.style.height = `${maxFlowHeight}px`;
            awsFlow.style.height = `${maxFlowHeight}px`;

            // Align individual boxes (Input vs Input, UserBase vs UserBase, Output vs Output)
            const gcpBoxes = gcpFlow.querySelectorAll('.step-box');
            const awsBoxes = awsFlow.querySelectorAll('.step-box');

            if (gcpBoxes.length === awsBoxes.length) {
                for (let i = 0; i < gcpBoxes.length; i++) {
                    gcpBoxes[i].style.height = 'auto';
                    awsBoxes[i].style.height = 'auto';
                    const maxBoxHeight = Math.max(gcpBoxes[i].offsetHeight, awsBoxes[i].offsetHeight);
                    gcpBoxes[i].style.height = `${maxBoxHeight}px`;
                    awsBoxes[i].style.height = `${maxBoxHeight}px`;
                }
            }
        }
    }

    // Cost Calculator Logic
    function updateCost() {
        // GCP
        const gcpTraining = (parseFloat(document.getElementById('gcp-training-cost').value) || 0) * (parseFloat(document.getElementById('gcp-training-mult').value) || 0);
        const gcpTuning = (parseFloat(document.getElementById('gcp-tuning-cost').value) || 0) * (parseFloat(document.getElementById('gcp-tuning-mult').value) || 0);
        const gcpPrediction = (parseFloat(document.getElementById('gcp-prediction-cost').value) || 0) * (parseFloat(document.getElementById('gcp-prediction-mult').value) || 0);

        const gcpTotal = Math.round(gcpTraining + gcpTuning + gcpPrediction);
        const gcpTotalEl = document.getElementById('gcp-total');
        if (gcpTotalEl) gcpTotalEl.textContent = `$${gcpTotal}`;

        // AWS
        const awsTraining = (parseFloat(document.getElementById('aws-training-cost').value) || 0) * (parseFloat(document.getElementById('aws-training-mult').value) || 0);
        const awsTuning = (parseFloat(document.getElementById('aws-tuning-cost').value) || 0) * (parseFloat(document.getElementById('aws-tuning-mult').value) || 0);
        const awsPrediction = (parseFloat(document.getElementById('aws-prediction-cost').value) || 0) * (parseFloat(document.getElementById('aws-prediction-mult').value) || 0);

        const awsTotal = Math.round(awsTraining + awsTuning + awsPrediction);
        const awsTotalEl = document.getElementById('aws-total');
        if (awsTotalEl) awsTotalEl.textContent = `$${awsTotal}`;
    }

    // Add listeners
    const costInputs = [
        'gcp-training-cost', 'gcp-training-mult', 'gcp-tuning-cost', 'gcp-tuning-mult', 'gcp-prediction-cost', 'gcp-prediction-mult',
        'aws-training-cost', 'aws-training-mult', 'aws-tuning-cost', 'aws-tuning-mult', 'aws-prediction-cost', 'aws-prediction-mult'
    ];

    costInputs.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('input', updateCost);
        }
    });

    // Initial calculation to set totals correctly on load
    updateCost();

    // Run custom equalization on load and resize
    equalizeWorkflowHeights();
    window.addEventListener('resize', equalizeWorkflowHeights);
    window.addEventListener('load', equalizeWorkflowHeights);

    // Run again after a short delay to ensure fonts/layout are stable
    setTimeout(equalizeWorkflowHeights, 100);
    setTimeout(equalizeWorkflowHeights, 500);
});
