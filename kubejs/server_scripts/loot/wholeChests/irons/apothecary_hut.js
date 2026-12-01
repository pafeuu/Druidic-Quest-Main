// priority: 99
LootJS.modifiers(event=>{

    event.addLootTableModifier("irons_spellbooks:chests/mangrove_hut/hidden_potion_storage")
    .removeLoot(Ingredient.all)
    .addWeightedLoot([2,3],[
        Item.of("minecraft:blaze_powder",3).withChance(10),
        Item.of("kubejs:primitive_alchemical_dust",3).withChance(10),
        Item.of("irons_spellbooks:arcane_essence",3).withChance(10)
    ])
    .addWeightedLoot([2,5],[
        Item.of("enigmaticlegacy:mending_mixture",1).withChance(10),
        Item.of("irons_spellbooks:oakskin_elixir",3).withChance(10),
        Item.of("irons_spellbooks:greater_oakskin_elixir",1).withChance(10)
    ])
    .addWeightedLoot([1,3],[
        Item.of("irons_spellbooks:common_ink").withChance(10),
        Item.of("air").withChance(10)
    ])
    .addLoot("irons_spellbooks:scroll")
    .functions("irons_spellbooks:scroll", (f) => {
        f.customFunction({
            function: "irons_spellbooks:randomize_spell",
            quality: {
                min: 0.0,
                max: 0.0,
            },
            spell_filter: {
                school: "irons_spellbooks:nature"
            }
        });
    })
    .randomChance(0.1)
    .addLoot(Item.of("kubejs:enchanting_rune_of_nature"))

    event.addLootTableModifier("irons_spellbooks:chests/mangrove_hut/potion_ingredient_storage")
    .removeLoot(Ingredient.all)
    .addWeightedLoot([2,5],[
        Item.of("minecraft:blaze_powder",1).withChance(10),
        Item.of("ars_nouveau:mendosteen_pod",3).withChance(30),
        Item.of("irons_spellbooks:arcane_essence",1).withChance(10)
    ])
    .addWeightedLoot([1,3],[
        Item.of("irons_spellbooks:common_ink").withChance(10),
        Item.of("wizards_reborn:arcanum",3).withChance(10),
        Item.of("minecraft:lapis_lazuli",2).withChance(10),
    ])
    .randomChance(0.1)
    .addLoot(Item.of("kubejs:enchanting_rune_of_nature"))

    event.addLootTableModifier("irons_spellbooks:chests/mangrove_hut")
    .removeLoot(Ingredient.all)
    .addWeightedLoot([2,8],[
        Item.of("ars_nouveau:mendosteen_pod",5).withChance(30),
        Item.of("arsdelight:mendosteen_pie_slice",1).withChance(10),
        Item.of("arsdelight:mendosteen_tea",1).withChance(10),
        Item.of("arsdelight:mendosteen_chicken",1).withChance(5)
    ])
    .addWeightedLoot([1],[
        Item.of("irons_spellbooks:common_ink").withChance(10),
        Item.of("air").withChance(10)
    ])
    .randomChance(0.1)
    .addLoot(Item.of("kubejs:enchanting_rune_of_nature"))

    

    
    
})