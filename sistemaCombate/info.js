const skillsettings =
{
    skillList:
    [
        {
            nome: "Zio",
            tipo: "Raio",
            custoHP: false,
            custo: 4,
            bf_db: false,
            magic: true,
            effect: 10,
            effectV: 7,
            party: false,
            multTar: false
        },

        {
            nome: "Garu",
            tipo: "Vento",
            custoHP: false,
            custo: 4,
            bf_db: false,
            magic: true,
            effect: 10,
            effectV: 7,
            party: false,
            multTar: false
        },

        {
            nome: "Dia",
            tipo: "Cura",
            custoHP: false,
            custo: 4,
            bf_db: false,
            magic: true,
            effect: 10,
            effectV: 7,
            party: true,
            multTar: false
        },

        {
            nome: "Tarukaja",
            tipo: "buff",
            custoHP: false,
            custo: 12,
            bf_db: true,
            magic: true,
            effect: "ataque+",
            effectV: null,
            party: true,
            multTar: false
        }
    ],
    weaponList:
    [
        {
            type: "Espada de uma mao",
            name: "Espada do Erick",
            afinidade: "Contundente",
            damage: 5
        },
        {
            type: "Naginata",
            name: "Naginata da Aisha",
            afinidade: "Cortante",
            damage: 5
        },
        {
            type: "Shield",
            name: "Escudo do Noah",
            afinidade: "Contundente",
            damage: 3
        },
        {
            type: "Okatana",
            name: "Okatana do Samuel",
            afinidade: "Cortante",
            damage: 6
        }
    ],
    equipmentList:
    {
        chest: [
            {
                type: "Chest",
                name: "Jaqueta do Erick",
                afinidades: [

                    {
                        tipo: "Cortante",
                        multDano: 1,
                        repel: false
                    },

                    {
                        tipo: "Contundente",
                        multDano: 1,
                        repel: false
                    },

                    {
                        tipo: "Perfurante",
                        multDano: 1,
                        repel: false
                    },

                    {
                        tipo: "Fogo",
                        multDano: 1,
                        repel: false
                    },

                    {
                        tipo: "Gelo",
                        multDano: 1,
                        repel: false
                    },

                    {
                        tipo: "Raio",
                        multDano: 0.60,
                        repel: false
                    },

                    {
                        tipo: "Vento",
                        multDano: 1.75,
                        repel: false
                    },

                    {
                        tipo: "Luz",
                        multDano: 1,
                        repel: false
                    },

                    {
                        tipo: "Trevas",
                        multDano: 1,
                        repel: false
                    },

                    {
                        tipo: "Cura",
                        multDano: 1,
                        repel: false
                    },

                    {
                        tipo: "buff",
                        multDano: 1,
                        repel: false
                    },

                    {
                        tipo: "Onipotência",
                        multDano: 1,
                        repel: false
                    }
                ],
                defense: 5,
            }
        ]
    }
};
const enemies = [
    {
        nome: "Zumbi",
        health: 28,
        hpMax: 28,
        soulbyte: 15,
        sbMax: 15,
        expRwd: 4,
        level: 0,
        afinidades:
            [
                {
                    tipo: "Cortante",
                    multDano: 1,
                    repel: false
                },

                {
                    tipo: "Contundente",
                    multDano: 1,
                    repel: false
                },

                {
                    tipo: "Perfurante",
                    multDano: 1,
                    repel: false
                },

                {
                    tipo: "Fogo",
                    multDano: 1,
                    repel: false
                },

                {
                    tipo: "Gelo",
                    multDano: 1,
                    repel: false
                },

                {
                    tipo: "Raio",
                    multDano: 1,
                    repel: false
                },

                {
                    tipo: "Vento",
                    multDano: 1.75,
                    repel: false
                },

                {
                    tipo: "Luz",
                    multDano: 1,
                    repel: false
                },

                {
                    tipo: "Trevas",
                    multDano: 1,
                    repel: false
                },

                {
                    tipo: "Cura",
                    multDano: 1,
                    repel: false
                },

                {
                    tipo: "buff",
                    multDano: 1,
                    repel: false
                },

                {
                    tipo: "Onipotência",
                    multDano: 1,
                    repel: false
                }
            ],
        skills:
            [
                skillsettings.skillList[0],
                null,
                null,
                null,
                null,
                null,
                null,
                null
            ],

        atributos:
        {
            for: 2,
            mag: 2,
            res: 1,
            sor: 1,
            agi: 4
        }
    },

    {
        nome: "Slime",
        health: 35,
        hpMax: 35,
        soulbyte: 12,
        sbMax: 12,
        expRwd: 5,
        level: 1,

        afinidades: [
            {
                tipo: "Cortante",
                multDano: 0.60,
                repel: false
            },
            {
                tipo: "Contundente",
                multDano: 0.60,
                repel: false
            },
            {
                tipo: "Fogo",
                multDano: 1.75,
                repel: false
            }
        ],

        skills: [],

        atributosBase: {
            for: 2,
            mag: 3,
            res: 5,
            sor: 1,
            agi: 1
        }
    },

    {
        nome: "Morcego",
        health: 20,
        hpMax: 20,
        soulbyte: 20,
        sbMax: 20,
        expRwd: 5,
        level: 1,

        afinidades: [
            {
                tipo: "Raio",
                multDano: 1.75,
                repel: false
            },
            {
                tipo: "Vento",
                multDano: 0.60,
                repel: false
            }
        ],

        skills: [
            skillsettings.skillList[1]
        ],

        atributosBase: {
            for: 3,
            mag: 4,
            res: 1,
            sor: 3,
            agi: 7
        }
    },

    {
        nome: "Mini Boss",
        boss: true,
        health: 120,
        hpMax: 120,
        soulbyte: 30,
        sbMax: 30,
        expRwd: 40,
        level: 4,

        afinidades: [
            {
                tipo: "Raio",
                multDano: 1.75,
                repel: false
            },
            {
                tipo: "Vento",
                multDano: 0.60,
                repel: false
            }
        ],

        skills: [
            skillsettings.skillList[1]
        ],

        atributosBase: {
            for: 6,
            mag: 4,
            res: 5,
            sor: 3,
            agi: 4
        }
    },

    {
        nome: "Death - Arcano XIII",
        boss: true,
        health: 260,
        hpMax: 260,
        soulbyte: 80,
        sbMax: 80,
        expRwd: 120,
        level: 10,

        afinidades: [
            {
                tipo: "Luz",
                multDano: 1.50,
                repel: false
            },
            {
                tipo: "Trevas",
                multDano: 0.50,
                repel: false
            },
            {
                tipo: "Vento",
                multDano: 0.75,
                repel: false
            },
            {
                tipo: "Raio",
                multDano: 1,
                repel: false
            }
        ],

        skills: [
            skillsettings.skillList[1], // Garu
            skillsettings.skillList[3]  // Tarukaja
        ],

        atributosBase: {
            for: 11,
            mag: 9,
            res: 8,
            sor: 7,
            agi: 6
        }
    }
];

const soulFragments = {
    Arc:
    {
        nome: "Arc",
        level: 1,
        exp: 0,
        model: "X1",
        skills:
            [
                skillsettings.skillList[0],
                null,
                null,
                null,
                null,
                null,
                null,
                null
            ],

        somaAT:
        {
            for: 2,
            mag: 2,
            res: 0,
            sor: 1,
            agi: 4
        }
    },

    Aeris:
    {
        nome: "Aeris",
        level: 3,
        exp: 500,
        model: "Z8",
        skills:
            [
                skillsettings.skillList[1],
                skillsettings.skillList[2],
                null,
                null,
                null,
                null,
                null,
                null
            ],

        somaAT:
        {
            for: 0,
            mag: 6,
            res: 1,
            sor: 4,
            agi: 2
        }
    }
};

const char = {
    protag:
    {
        nome: "Erick",
        level: 1,
        exp: 0,
        health: 75,
        hpMax: 75,
        soulbyte: 48,
        sbMax: 48,
        exp: 0,
        expCap: 75,
        compatibility: {
            SoulFrag: ["Eri", "X1", "Z3", "L2", "SR+"],
            weapon: "Espada de uma mao",
        },
        equipment: {
            weapon: skillsettings.weaponList[0],
            chest: skillsettings.equipmentList.chest[0],
            legs: null,
            head: null,
            accessory: null
        },
        afinidades: null,
        soulFrag: null,
        atributosBase:
        {
            for: 5,
            mag: 5,
            res: 5,
            sor: 5,
            agi: 5
        },

        mdfAt:
        {
            ataque: {
                modifier: 1,
                time: null
            },
            defesa: {
                modifier: 1,
                time: null
            },
            esq_pre: {
                modifier: 1,
                time: null
            }
        }
    },

    Aisha:
    {
        nome: "Aisha",
        level: 3,
        exp: 500,
        health: 70,
        hpMax: 70,
        soulbyte: 78,
        sbMax: 78,
        exp: 0,
        expCap: 108,
        compatibility: {
            weapon: "Naginata"
        },
        equipment: {
            weapon: skillsettings.weaponList[1],
            chest: null,
            legs: null,
            head: null,
            accessory: null
        },
        afinidades:
        [
            {
                tipo: "Cortante",
                multDano: 1,
                repel: false
            },

            {
                tipo: "Contundente",
                multDano: 1,
                repel: false
            },

            {
                tipo: "Perfurante",
                multDano: 1,
                repel: false
            },

            {
                tipo: "Fogo",
                multDano: 1,
                repel: false
            },

            {
                tipo: "Gelo",
                multDano: 1,
                repel: false
            },

            {
                tipo: "Raio",
                multDano: 1.75,
                repel: false
            },

            {
                tipo: "Vento",
                multDano: 0.60,
                repel: false
            },

            {
                tipo: "Luz",
                multDano: 1,
                repel: false
            },

            {
                tipo: "Trevas",
                multDano: 1,
                repel: false
            },

            {
                tipo: "Cura",
                multDano: 1,
                repel: false
            },

            {
                tipo: "Onipotência",
                multDano: 1,
                repel: false
            }
        ],

        soulFrag: soulFragments.Aeris,
        atributosBase:
        {
            for: 4,
            mag: 9,
            res: 6,
            sor: 5,
            agi: 7
        },

        mdfAt:
        {
            ataque: 1,
            defesa: 1,
            esq_pre: 1
        }
    },

    Noah:
    {
        nome: "Noah",
        level: 4,
        exp: 800,
        health: 118,
        hpMax: 118,
        soulbyte: 48,
        sbMax: 48,
        compatibility: {
            weapon: "Shield"
        },
        equipment: {
            weapon: skillsettings.weaponList[2],
            chest: null,
            legs: null,
            head: null,
            accessory: null
        },
        afinidades:
        [
            {
                tipo: "Cortante",
                multDano: 1,
                repel: false
            },

            {
                tipo: "Contundente",
                multDano: 0.60,
                repel: false
            },

            {
                tipo: "Perfurante",
                multDano: 1,
                repel: false
            },

            {
                tipo: "Fogo",
                multDano: 0.60,
                repel: false
            },

            {
                tipo: "Gelo",
                multDano: 1,
                repel: false
            },

            {
                tipo: "Raio",
                multDano: 1,
                repel: false
            },

            {
                tipo: "Vento",
                multDano: 1,
                repel: false
            },

            {
                tipo: "Luz",
                multDano: 1,
                repel: false
            },

            {
                tipo: "Trevas",
                multDano: 1.75,
                repel: false
            },

            {
                tipo: "Cura",
                multDano: 1,
                repel: false
            },

            {
                tipo: "Onipotência",
                multDano: 1,
                repel: false
            }
        ],

        soulFragments: null,
        atributosBase:
        {
            for: 8,
            mag: 3,
            res: 12,
            sor: 7,
            agi: 5
        },

        mdfAt:
        {
            ataque: 1,
            defesa: 1,
            esq_pre: 1
        }
    },

    Samuel:
    {
        nome: "Samuel",
        level: 4,
        exp: 800,
        health: 104,
        hpMax: 104,
        soulbyte: 42,
        sbMax: 42,
        compatibility: {
            weapon: "Okatana"
        },
        equipment: {
            weapon: skillsettings.weaponList[3],
            chest: null,
            legs: null,
            head: null,
            accessory: null
        },
        afinidades:
        [
            {
                tipo: "Cortante",
                multDano: 1,
                repel: false
            },

            {
                tipo: "Contundente",
                multDano: 0.60,
                repel: false
            },

            {
                tipo: "Perfurante",
                multDano: 1.75,
                repel: false
            },

            {
                tipo: "Fogo",
                multDano: 1,
                repel: false
            },

            {
                tipo: "Gelo",
                multDano: 1,
                repel: false
            },

            {
                tipo: "Raio",
                multDano: 1,
                repel: false
            },

            {
                tipo: "Vento",
                multDano: 1,
                repel: false
            },

            {
                tipo: "Luz",
                multDano: 1,
                repel: false
            },

            {
                tipo: "Trevas",
                multDano: 1,
                repel: false
            },

            {
                tipo: "Cura",
                multDano: 1,
                repel: false
            },

            {
                tipo: "Onipotência",
                multDano: 1,
                repel: false
            }
        ],

        atributosBase:
        {
            for: 13,
            mag: 3,
            res: 4,
            sor: 6,
            agi: 9
        },

        mdfAt:
        {
            ataque: 1,
            defesa: 1,
            esq_pre: 1
        }
    },

    Sherlock:
    {
        nome: "Sherlock",
        level: 10,
        exp: 2600,
        health: 169,
        soulbyte: 100,
        afinidades:
            [
                {
                    tipo: "Cortante",
                    multDano: 1,
                    repel: false
                },

                {
                    tipo: "Contundente",
                    multDano: 1,
                    repel: false
                },

                {
                    tipo: "Perfurante",
                    multDano: 1,
                    repel: false
                },

                {
                    tipo: "Fogo",
                    multDano: 1,
                    repel: false
                },

                {
                    tipo: "Gelo",
                    multDano: 1,
                    repel: false
                },

                {
                    tipo: "Raio",
                    multDano: 1.75,
                    repel: false
                },

                {
                    tipo: "Vento",
                    multDano: 0.45,
                    repel: false
                },

                {
                    tipo: "Luz",
                    multDano: 1,
                    repel: false
                },

                {
                    tipo: "Trevas",
                    multDano: 1,
                    repel: false
                },

                {
                    tipo: "Cura",
                    multDano: 1,
                    repel: false
                },

                {
                    tipo: "Onipotência",
                    multDano: 1,
                    repel: false
                }
            ],

        atributosBase:
        {
            for: 4,
            mag: 9,
            res: 6,
            sor: 5,
            agi: 7
        },

        mdfAt:
        {
            ataque: 1,
            defesa: 1,
            esq_pre: 1
        }
    }
};

function criarModificadores()
{
    return {
        ataque: {
            modifier: 1,
            time: null
        },
        defesa: {
            modifier: 1,
            time: null
        },
        esq_pre: {
            modifier: 1,
            time: null
        }
    };
};

function padronizarAfinidades(afinidades){
    
    const tipos = [
        "Cortante",
        "Contundente",
        "Perfurante",
        "Fogo",
        "Gelo",
        "Raio",
        "Vento",
        "Luz",
        "Trevas",
        "Cura",
        "buff",
        "Onipotência"
    ];

    return tipos.map(tipo =>{
        const existente = afinidades?.find(
            afinidade => afinidade.tipo === tipo
        );

        return {
            tipo: tipo,
            multDano: existente?.multDano ?? 1,
            repel: existente?.repel ?? false
        };
    });
};

function padronizarPersonagem(personagem){

    personagem.hpMax ??= personagem.health;
    personagem.sbMax ??= personagem.soulbyte;

    personagem.exp ??= 0;

    personagem.expCap ??= Math.round(
        75 * Math.pow(1.20, personagem.level - 1)
    );

    personagem.soulFrag ??= personagem.soulFragments ?? null;

    personagem.atributosBase ??= personagem.atributos;

    personagem.afinidades = padronizarAfinidades( personagem.afinidades ?? personagem.equipment?.chest?.afinidades );

    personagem.mdfAt = criarModificadores();

    personagem.defendendo = false;
};

Object.values(char).forEach(personagem =>{
    padronizarPersonagem(personagem);
});

enemies.forEach(inimigo =>{
    padronizarPersonagem(inimigo);
});

export { char, soulFragments, skillsettings, enemies };