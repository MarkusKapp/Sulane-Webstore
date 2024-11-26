//catching error
// Helper function to map Firebase errors to user-friendly messages
export function getErrorMessage(errorCode) {
    switch (errorCode) {
        case 'auth/email-already-in-use':
            return "See meiliaadress on juba kontoga seotud. Palun kasuta teist meili.";
        case 'auth/invalid-email':
            return "Palun kontrolli kas kirjutasid meiliaadressi õigesti. Enamasti on meiliaadressides sümbolid nagu '@' ja '.ee/.com'";
        case 'auth/weak-password':
            return "Parool peab olema vähemalt 6 tähemärki pikk.";
        case 'auth/user-not-found':
            return "Sellise meiliaadressiga kasutajat ei leitud. Palun proovige uuesti või looge uus kasutaja.";
        case 'auth/invalid-credential':
            return "Vale parool või kasutajanimi(meiliaadress). Palun kontrollige ning proovige uuesti.";
        default:
            return "Esines viga. Palun proovige uuesti.";
    }
}