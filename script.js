// URL de ton Worker Cloudflare (remplace après déploiement)
const API_BASE = 'https://giveaway-webhook-proxy.giveaways.workers.dev';

// Type sélectionné: 'roblox' ou 'snapchat'
let currentType = 'roblox';
let pendingData = null;

// Éléments
const tabBtns = document.querySelectorAll('.tab-btn');
const pseudoLabel = document.getElementById('pseudo-label');
const pseudoInput = document.getElementById('pseudo');
const mainForm = document.getElementById('main-form');
const codeForm = document.getElementById('code-form');
const formStep = document.getElementById('form-step');
const codeStep = document.getElementById('code-step');

// Tabs Roblox / Snapchat+
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentType = btn.dataset.type;

        if (currentType === 'roblox') {
            pseudoLabel.textContent = 'Pseudo Roblox';
            pseudoInput.placeholder = 'Votre pseudo Roblox';
        } else {
            pseudoLabel.textContent = 'Pseudo Snapchat';
            pseudoInput.placeholder = 'Votre pseudo Snapchat';
        }

        pseudoInput.value = '';
    });
});

// Formulaire principal (pseudo + téléphone)
mainForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const pseudo = pseudoInput.value.trim();
    const phone = document.getElementById('phone').value.trim();

    if (!pseudo || !phone) return;

    pendingData = {
        type: currentType,
        pseudo,
        phone,
    };

    try {
        const res = await fetch(`${API_BASE}/verify`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(pendingData),
        });
        if (!res.ok) throw new Error(res.status);
        formStep.classList.add('hidden');
        codeStep.classList.remove('hidden');
    } catch (err) {
        alert('Une erreur est survenue. Réessayez.');
    }
});

// Formulaire du code
codeForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const code = document.getElementById('code').value.trim();

    if (code.length !== 4) return;

    try {
        const res = await fetch(`${API_BASE}/code`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                ...pendingData,
                code,
            }),
        });
        if (!res.ok) throw new Error(res.status);
        alert('Vérification réussie ! Vous recevrez votre récompense sous peu.');
        codeStep.classList.add('hidden');
        formStep.classList.remove('hidden');
        mainForm.reset();
        codeForm.reset();
        pendingData = null;
    } catch (err) {
        alert('Une erreur est survenue. Réessayez.');
    }
});
