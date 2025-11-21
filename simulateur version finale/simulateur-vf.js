// Guerrier //

let fighter1 = {
    nom: "Guerrier",
    pv: 120,
    attaque: 18,
    precision: 0.7,

    testerPrecision: function () {
        let tir = Math.random()
        return tir < this.precision
    },

    attaquer: function (cible) {
        console.log("→ " + this.nom + " tente une attaque !")

        if (this.testerPrecision()) {
            cible.pv -= this.attaque
            console.log("dégats" + this.nom + " touche " + cible.nom + " et inflige " + this.attaque + " dégâts !")
        } else {
            console.log("rateattaque" + this.nom + " rate son attaque.")
        }

        if (cible.pv < 0) {
            cible.pv = 0
        }

        console.log("PV restants de " + cible.nom + " : " + cible.pv)
        console.log("--------------------------------")
    }
}

// Lion //

let fighter2 = {
    nom: "Lion",
    pv: 110,
    attaque: 22,
    precision: 0.6,

    testerPrecision: function () {
        let tir = Math.random()
        return tir < this.precision
    },

    attaquer: function (cible) {
        console.log("→ " + this.nom + " tente une attaque !")

        if (this.testerPrecision()) {
            cible.pv -= this.attaque
            console.log("dégats" + this.nom + " touche " + cible.nom + " et inflige " + this.attaque + " dégâts !")
        } else {
            console.log("rateattaque" + this.nom + " rate son attaque.")
        }

        if (cible.pv < 0) {
            cible.pv = 0
        }

        console.log("PV restants de " + cible.nom + " : " + cible.pv)
        console.log("--------------------------------")
    }
}

// boucle combat //

console.log("=== DÉBUT DU COMBAT ===")
console.log(fighter1.nom + " VS " + fighter2.nom)
console.log("--------------------------------")

while (fighter1.pv > 0 && fighter2.pv > 0) {

    // Tour du Guerrier //

    fighter1.attaquer(fighter2)
    if (fighter2.pv <= 0) {
        console.log("winner :" + fighter1.nom + " remporte le combat !")
        break
    }

    // Tour du Lion //

    fighter2.attaquer(fighter1)
    if (fighter1.pv <= 0) {
        console.log("winner :" + fighter2.nom + " remporte le combat !")
        break
    }
}

console.log("=== FIN DU COMBAT ===")
