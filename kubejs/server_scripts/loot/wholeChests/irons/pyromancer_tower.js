// priority: 99
LootJS.modifiers(event=>{

    event.addLootTableModifier("irons_spellbooks:chests/pyromancer_tower/burnt_chest")
    .removeLoot(Ingredient.all)
    .addWeightedLoot([6,15],[
        Item.of("minecraft:coal").withChance(10),
        Item.of("kubejs:coal_chunk",3).withChance(10),
        Item.of("minecraft:charcoal").withChance(10),
        Item.of("kubejs:charcoal_chunk",3).withChance(10),
        Item.of("minecraft:gunpowder").withChance(10)
    ])
    .addWeightedLoot([1],[
        Item.of("irons_spellbooks:scroll").withChance(10),
        Item.of("irons_spellbooks:common_ink").withChance(5),
        Item.of("air").withChance(10)
    ])
    .functions("irons_spellbooks:scroll", (f) => {
        f.customFunction({
            function: "irons_spellbooks:randomize_spell",
            quality: {
                min: 0.0,
                max: 0.0,
            },
            spell_filter: {
                school: "irons_spellbooks:fire"
            }
        });
    })
    .randomChance(0.005)
    .addLoot(Item.of("kubejs:enchanting_rune_of_fire"))

    event.addLootTableModifier("irons_spellbooks:chests/pyromancer_tower/pyromancer_supplies")
    .removeLoot(Ingredient.all)
    .addWeightedLoot([4,8],[
        Item.of("minecraft:paper").withChance(10),
        Item.of("minecraft:red_candle",9).withChance(10),
        Item.of("minecraft:writable_book").withChance(10),
        Item.of("wizards_reborn:red_arcane_lumos",3).withChance(10),
        Item.of("minecraft:book").withChance(10)
    ])
    .addWeightedLoot([1],[
        Item.of("irons_spellbooks:scroll").withChance(10)
    ])
    .functions("irons_spellbooks:scroll", (f) => {
        f.customFunction({
            function: "irons_spellbooks:randomize_spell",
            quality: {
                min: 0.0,
                max: 0.0,
            },
            spell_filter: {
                school: "irons_spellbooks:fire"
            }
        });
    })
    .randomChance(0.005)
    .addLoot(Item.of("kubejs:enchanting_rune_of_fire"))


    event.addLootTableModifier("irons_spellbooks:chests/pyromancer_tower/pyromancer_basic_storage")
    .removeLoot(Ingredient.all)
    .addWeightedLoot([2,5],[
        Item.of("irons_spellbooks:fire_ale").withChance(10),
        Item.of("ars_nouveau:bombegranate_pod",2).withChance(20),
        Item.of("arsdelight:bombegrante_pie_slice").withChance(10),
        Item.of("minecraft:bread").withChance(10)
    ])
    .randomChance(0.005)
    .addLoot(Item.of("kubejs:enchanting_rune_of_fire"))

    event.addLootTableModifier("irons_spellbooks:chests/pyromancer_tower/fire_ale_cask")
    .removeLoot(Ingredient.all)
    .addWeightedLoot([2,5],[
        Item.of("irons_spellbooks:fire_ale").withChance(10)
    ])

    

    
    
})