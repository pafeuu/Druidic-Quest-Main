
ServerEvents.recipes(event => {
    if (generateNewDataFiles == false)
        return;

    let NeedsBlockAddition = [
        "minecraft:purpur",
        "twilightforest:aurora"
    ]

    let IWCrackedBlocks = [
        "immersive_weathering:cracked_deepslate_tile",
        "immersive_weathering:cracked_nether_brick",
        "immersive_weathering:cracked_polished_blackstone",
        "immersive_weathering:cracked_stone_brick",
        "immersive_weathering:cracked_deepslate_brick",
        "immersive_weathering:cracked_polished_blackstone_brick",
    ]

    let NeedsStoneAddition = [
        "aether:angelic",
        "aether:hellfire",
        "deep_aether:nimbus",
        "aether:carved",
        "ancient_aether:aerogetic",
        "naturesaura:infused"
    ]
    let ModsThatNameBricksWeirdly = [
        "quark",
        "botania",
        "supplementaries",
        "deep_aether",
        "twilightforest",
        "ars_nouveau",
        "naturesaura",
        "wizards_reborn",
        "astrological"
    ]

    let ModsThatNameTilesWeirdly = [
        "astrological",
        "vintagedelight",
        "supplementaries",
        "wizards_reborn"
    ]
    Ingredient.of(["#minecraft:stairs"]).subtract("#minecraft:wooden_stairs").itemIds.forEach(stair => {

        let split = stair.split(":")
        let mod_id = split[0]
        let itemName = split[1]
        let originalBlock = stair.replace("_stairs", "")

        if (mod_id == "copycats")
            return;

        if (IWCrackedBlocks.includes(originalBlock))
            originalBlock = originalBlock.replace("immersive_weathering", "minecraft")

        if (itemName.includes("left") || itemName.includes("right")) {
            originalBlock = originalBlock.replace("_right", "")
            originalBlock = originalBlock.replace("_left", "")
            originalBlock = originalBlock.replace("nagastone", "etched_nagastone")
        }


        if (!ModsThatNameBricksWeirdly.includes(mod_id))
            originalBlock = originalBlock.replace("brick", "bricks")

        if (!ModsThatNameTilesWeirdly.includes(mod_id))
            originalBlock = originalBlock.replace("tile", "tiles")

        if (originalBlock == "deep_aether:mossy_holystone_brick")
            originalBlock = originalBlock + "s" // I hate you deep aether

        if (NeedsBlockAddition.includes(originalBlock))
            originalBlock = originalBlock + "_block"

        if (NeedsStoneAddition.includes(originalBlock))
            originalBlock = originalBlock + "_stone"

        if (originalBlock == "quark:calcite" || originalBlock == "quark:dripstone_block" || originalBlock == "quark:tuff")
            originalBlock = originalBlock.replace("quark", "minecraft")

        if (mod_id == "twigs" || mod_id == "create")
            originalBlock = originalBlock.replace("shingle", "shingles")

        if (itemName == "corporea_stairs")
            originalBlock = "botania:corporea_block"

        if (itemName == "charred_stairs")
            originalBlock = "immersive_weathering:charred_planks"

        if (itemName == "bold_castle_brick_stairs")
            originalBlock = "twilightforest:bold_castle_brick_tile"

        if (itemName == "encased_castle_brick_stairs")
            originalBlock = "twilightforest:encased_castle_brick_tile"

        if (itemName.includes("right")) {
            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/${itemName}` + ".json", {
                "type": "minecraft:crafting_shaped",
                "pattern": [
                    "##",
                    " #"
                ],
                "key": {
                    "#": {
                        "item": originalBlock
                    }
                },
                "result": {
                    "item": stair,
                    "count": 4
                }
            }
            )
        }
        else {
            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/${itemName}` + ".json", {
                "type": "minecraft:crafting_shaped",
                "pattern": [
                    "# ",
                    "##"
                ],
                "key": {
                    "#": {
                        "item": originalBlock
                    }
                },
                "result": {
                    "item": stair,
                    "count": 4
                }
            }
            )
        }

    })


    Ingredient.of("#minecraft:slabs").subtract(["#minecraft:wooden_slabs", "#quark:vertical_slabs"]).itemIds.forEach(slab => {

        let split = slab.split(":")
        let mod_id = split[0]
        let itemName = split[1]
        let originalBlock = slab.replace("_slab", "")

        if (mod_id == "copycats")
            return;

        if (itemName == "checker_slab")
            originalBlock = "supplementaries:checker_block"

        if (itemName == "charred_slab")
            originalBlock = "immersive_weathering:charred_planks"

        if (itemName == "corporea_slab")
            originalBlock = "botania:corporea_block"

        if (mod_id == "craftingstation")
            return;

        if (IWCrackedBlocks.includes(originalBlock))
            originalBlock = originalBlock.replace("immersive_weathering", "minecraft")

        if (NeedsBlockAddition.includes(originalBlock))
            originalBlock = originalBlock + "_block"

        if (NeedsStoneAddition.includes(originalBlock))
            originalBlock = originalBlock + "_stone"

        if (originalBlock == "quark:calcite" || originalBlock == "quark:dripstone_block" || originalBlock == "quark:tuff")
            originalBlock = originalBlock.replace("quark", "minecraft")

        if (!ModsThatNameBricksWeirdly.includes(mod_id))
            originalBlock = originalBlock.replace("brick", "bricks")

        if (originalBlock == "deep_aether:mossy_holystone_brick")
            originalBlock = originalBlock + "s" // I hate you deep aether

        if (!ModsThatNameTilesWeirdly.includes(mod_id))
            originalBlock = originalBlock.replace("tile", "tiles")

        if (mod_id !== "quark")
            originalBlock = originalBlock.replace("shingle", "shingles")

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/${itemName}` + ".json", {
            "type": "minecraft:crafting_shaped",
            "pattern": [
                "##"
            ],
            "key": {
                "#": {
                    "item": originalBlock
                }
            },
            "result": {
                "item": slab,
                "count": 4
            }
        }
        )

    })

    Ingredient.of("#minecraft:planks").itemIds.forEach(plank => {

        let split = plank.split(":")
        let mod_id = split[0]
        let itemName = split[1]
        let slab = plank.replace("_planks", "_slab")
        let pressurePlate = plank.replace("_planks", "_pressure_plate")
        let stairs = plank.replace("_planks", "_stairs")
        let trapdoor = plank.replace("_planks", "_trapdoor")
        let door = plank.replace("_planks", "_door")

        if (mod_id == "everycomp")
            return;

        if (itemName.startsWith("mossy"))
            return;

        if (itemName.startsWith("framed"))
            return;

        if (itemName.startsWith("pattern"))
            return;

        if (itemName.startsWith("vertical"))
            return;

        if (itemName.includes("chiseled"))
            return;

        if (itemName.includes("towerwood"))
            return;
        if (mod_id == "quark" || mod_id == "botania") {
            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/${itemName}`.replace("planks", "slab") + ".json", {
                "type": "minecraft:crafting_shaped",
                "pattern": [
                    "##"
                ],
                "key": {
                    "#": {
                        "item": plank
                    }
                },
                "result": {
                    "item": plank + "_slab",
                    "count": 4
                }
            }
            )

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/${itemName}`.replace("planks", "stairs") + ".json", {
                "type": "minecraft:crafting_shaped",
                "pattern": [
                    "# ",
                    "##"
                ],
                "key": {
                    "#": {
                        "item": plank
                    }
                },
                "result": {
                    "item": plank + "_stairs",
                    "count": 4
                }
            }
            )
            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/${itemName}`.replace("planks", "pressure_plate") + `.json`, {
                "type": "minecraft:crafting_shapeless",
                "ingredients": [
                    {
                        "item": plank + "_slab"
                    }
                ],
                "result": {
                    "item": pressurePlate,
                    "count": 1
                }
            })

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/${itemName}`.replace("planks", "door") + ".json", {
                "type": "minecraft:crafting_shaped",
                "pattern": [
                    "##",
                    "##",
                    "##"
                ],
                "key": {
                    "#": {
                        "item": plank + "_slab"
                    }
                },
                "result": {
                    "item": door,
                    "count": 3
                }
            }
            )

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/${itemName}`.replace("planks", "trapdoor") + ".json", {
                "type": "minecraft:crafting_shaped",
                "pattern": [
                    "###",
                    "###"
                ],
                "key": {
                    "#": {
                        "item": plank + "_slab"
                    }
                },
                "result": {
                    "item": trapdoor,
                    "count": 6
                }
            }
            )

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/conversion/${itemName}`.replace("planks", "pressure_plate") + `.json`, {
                "type": "minecraft:crafting_shapeless",
                "ingredients": [
                    {
                        "item": pressurePlate
                    }
                ],
                "result": {
                    "item": plank + "_slab",
                    "count": 1
                }
            })

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/conversion/${itemName}`.replace("planks", "door") + `.json`, {
                "type": "minecraft:crafting_shapeless",
                "ingredients": [
                    {
                        "item": door
                    }
                ],
                "result": {
                    "item": plank + "_slab",
                    "count": 2
                }
            })

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/conversion/${itemName}`.replace("planks", "trapdoor") + `.json`, {
                "type": "minecraft:crafting_shapeless",
                "ingredients": [
                    {
                        "item": trapdoor
                    }
                ],
                "result": {
                    "item": plank + "_slab",
                    "count": 1
                }
            })
        }
        else {

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/${itemName}`.replace("planks", "slab") + ".json", {
                "type": "minecraft:crafting_shaped",
                "pattern": [
                    "##"
                ],
                "key": {
                    "#": {
                        "item": plank
                    }
                },
                "result": {
                    "item": slab,
                    "count": 4
                }
            }
            )

            JsonIO.write(`kubejs/data/${mod_id}/recipes/${itemName}`.replace("planks", "stairs") + ".json", {
                "type": "minecraft:crafting_shaped",
                "pattern": [
                    "# ",
                    "##"
                ],
                "key": {
                    "#": {
                        "item": plank
                    }
                },
                "result": {
                    "item": stairs,
                    "count": 4
                }
            }
            )

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/${itemName}`.replace("planks", "pressure_plate") + `.json`, {
                "type": "minecraft:crafting_shapeless",
                "ingredients": [
                    {
                        "item": slab
                    }
                ],
                "result": {
                    "item": pressurePlate,
                    "count": 1
                }
            })

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/${itemName}`.replace("planks", "door") + ".json", {
                "type": "minecraft:crafting_shaped",
                "pattern": [
                    "##",
                    "##",
                    "##"
                ],
                "key": {
                    "#": {
                        "item": slab
                    }
                },
                "result": {
                    "item": door,
                    "count": 3
                }
            }
            )

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/${itemName}`.replace("planks", "trapdoor") + ".json", {
                "type": "minecraft:crafting_shaped",
                "pattern": [
                    "###",
                    "###"
                ],
                "key": {
                    "#": {
                        "item": slab
                    }
                },
                "result": {
                    "item": trapdoor,
                    "count": 6
                }
            }
            )

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/conversion/${itemName}`.replace("planks", "pressure_plate") + `.json`, {
                "type": "minecraft:crafting_shapeless",
                "ingredients": [
                    {
                        "item": pressurePlate
                    }
                ],
                "result": {
                    "item": slab,
                    "count": 1
                }
            })

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/conversion/${itemName}`.replace("planks", "door") + `.json`, {
                "type": "minecraft:crafting_shapeless",
                "ingredients": [
                    {
                        "item": door
                    }
                ],
                "result": {
                    "item": slab,
                    "count": 2
                }
            })

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/conversion/${itemName}`.replace("planks", "trapdoor") + `.json`, {
                "type": "minecraft:crafting_shapeless",
                "ingredients": [
                    {
                        "item": trapdoor
                    }
                ],
                "result": {
                    "item": slab,
                    "count": 1
                }
            })
        }

    })
})