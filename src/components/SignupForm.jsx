import { useState } from "react";

function SignupForm() {
    const [formData, setFormData] = useState({
        nom: "",
        email: "",
        motDePasse: ""
    });

    const [messageAccueil, setMessageAccueil] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Afficher les données du formulaire dans la console
        console.log("Données du formulaire:", formData);

        // Afficher le message d'accueil
        setMessageAccueil(`Bienvenue, ${formData.nom} ! Votre inscription est réussie.`);
    };

    return (
        <div>
            <h2>Inscription</h2>

            {messageAccueil && <p style={{color: 'green', fontWeight: 'bold'}}>{messageAccueil}</p>}

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Nom :</label>
                    <input type="text" name="nom" value={formData.nom} onChange={handleChange} required />
                </div>
                <div>
                    <label>Email :</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                </div>
                <div>
                    <label>Mot de passe :</label>
                    <input type="password" name="motDePasse" value={formData.motDePasse} onChange={handleChange} required />
                </div>
                <button type="submit">S'inscrire</button>
            </form>
            
        </div>
        
    );
}

export default SignupForm;