ServerEvents.recipes(event => {
    if (generateNewDataFiles == false)
        return;

    JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/sticks_from_log.json`, {
        "type": "sawmill:woodcutting",
        "count": 6,
        "ingredient": {
            "tag": "minecraft:logs"
        },
        "result": "minecraft:stick"
    })

    JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/sticks_from_planks.json`, {
        "type": "sawmill:woodcutting",
        "count": 2,
        "ingredient": {
            "tag": "minecraft:planks"
        },
        "result": "minecraft:stick"
    })

    Ingredient.of("#minecraft:planks").itemIds.forEach(plank => {

        let split = plank.split(":")
        let mod_id = split[0]
        let itemName = split[1]
        let woodType = itemName.replace("_planks", "")
        let logTag = plank.replace("planks", "logs")
        let log = plank.replace("planks", "log")
        let strippedLog = log.replace(":", ":stripped_")
        let wood = plank.replace("planks", "wood")
        let strippedWood = wood.replace(":", ":stripped_")
        let slab = plank.replace("planks", "slab")
        let pressurePlate = plank.replace("planks", "pressure_plate")
        let stairs = plank.replace("planks", "stairs")
        let trapdoor = plank.replace("planks", "trapdoor")
        let door = plank.replace("planks", "door")
        let fence = plank.replace("planks", "fence")
        let fenceGate = plank.replace("planks", "fence_gate")
        let shelf = `minecraft:${woodType}_shelf`

        let banister = `twilightforest:${woodType}_banister`

        let ladder = `quark:${woodType}_ladder`
        let chest = `quark:${woodType}_chest`
        let hollowLog = `quark:hollow_${woodType}_log`
        let post = `quark:${woodType}_post`
        let strippedPost = `quark:stripped_${woodType}_post`
        let verticalSlab = `quark:${woodType}_vertical_slab`

        let sign = `${mod_id}:${woodType}_sign`

        let signPost = `supplementaries:sign_post_${woodType}`

        let bigShelf = `handcrafted:${woodType}_shelf`
        let chair = `handcrafted:${woodType}_chair`
        let bench = `handcrafted:${woodType}_bench`
        let diningBench = `handcrafted:${woodType}_dining_bench`
        let pillarTrim = `handcrafted:${woodType}_pillar_trim`
        let cornerTrim = `handcrafted:${woodType}_corner_trim`
        let sideTable = `handcrafted:${woodType}_side_table`
        let desk = `handcrafted:${woodType}_desk`
        let nightstand = `handcrafted:${woodType}_nightstand`
        let cupboard = `handcrafted:${woodType}_cupboard`
        let drawer = `handcrafted:${woodType}_drawer`
        let table = `handcrafted:${woodType}_table`

        if (mod_id == "everycomp")
            return;

        if (itemName.startsWith("vertical"))
            return;
        if (itemName.startsWith("mossy"))
            return;
        if (itemName.startsWith("framed"))
            return;
        if (itemName.startsWith("pattern"))
            return;
        if (itemName.includes("towerwood"))
            return;

        if (itemName.includes("chiseled"))
            return;

        if (woodType == "crimson" || woodType == "warped") {
            log = log.replace("log", "stem")
            strippedLog = strippedLog.replace("log", "stem")
            wood = wood.replace("wood", "hyphae")
            strippedWood = strippedWood.replace("wood", "hyphae")
        }

        if (woodType == "bamboo" || woodType == "powdery") {
            log = log.replace("log", "block")
        }

        if (mod_id !== "minecraft") {
            shelf = `everycomp:vanillabackport/${mod_id}/${woodType}_shelf`
            bigShelf = `everycomp:hc/${mod_id}/${woodType}_shelf`
            chair = `everycomp:hc/${mod_id}/${woodType}_chair`
            bench = `everycomp:hc/${mod_id}/${woodType}_bench`
            diningBench = `everycomp:hc/${mod_id}/${woodType}_dining_bench`
            pillarTrim = `everycomp:hc/${mod_id}/${woodType}_pillar_trim`
            cornerTrim = `everycomp:hc/${mod_id}/${woodType}_corner_trim`
            sideTable = `everycomp:hc/${mod_id}/${woodType}_side_table`
            desk = `everycomp:hc/${mod_id}/${woodType}_desk`
            nightstand = `everycomp:hc/${mod_id}/${woodType}_nightstand`
            cupboard = `everycomp:hc/${mod_id}/${woodType}_cupboard`
            drawer = `everycomp:hc/${mod_id}/${woodType}_drawer`
            table = `everycomp:hc/${mod_id}/${woodType}_table`
            signPost = `supplementaries:${mod_id}/sign_post_${woodType}`
        }
        if (mod_id !== "minecraft" && mod_id !== "twilightforest") {
            banister = `everycomp:tf/${mod_id}/${woodType}_banister`
        }

        if (mod_id !== "minecraft" && mod_id !== "quark" && mod_id !== "twilightforest") {
            ladder = `everycomp:q/${mod_id}/${woodType}_ladder`
            chest = `everycomp:q/${mod_id}/${woodType}_chest`
        }

        if (mod_id !== "minecraft" && mod_id !== "quark" && mod_id) {
            ladder = `everycomp:q/${mod_id}/${woodType}_ladder`
            hollowLog = `everycomp:q/${mod_id}/hollow_${woodType}_log`
            post = `everycomp:q/${mod_id}/${woodType}_post`
            strippedPost = `everycomp:q/${mod_id}/stripped_${woodType}_post`
            verticalSlab = `everycomp:q/${mod_id}/${woodType}_vertical_slab`
        }

        if (mod_id == "twilightforest") {
            chest = `twilightforest:${woodType}_chest`
        }

        if (mod_id == "quark" || mod_id == "botania") {
            stairs = plank + "_stairs"
            slab = plank + "_slab"
            verticalSlab = `quark:${woodType}_plank_vertical_slab`
        }
        if (itemName == "oak_planks")
            ladder = `minecraft:ladder`

        if (itemName == "poplar_planks" || itemName == "pale_oak_planks") {
            ladder = `everycomp:q/${mod_id}/${woodType}_ladder`
            bigShelf = `everycomp:hc/${mod_id}/${woodType}_shelf`
            chair = `everycomp:hc/${mod_id}/${woodType}_chair`
            bench = `everycomp:hc/${mod_id}/${woodType}_bench`
            diningBench = `everycomp:hc/${mod_id}/${woodType}_dining_bench`
            pillarTrim = `everycomp:hc/${mod_id}/${woodType}_pillar_trim`
            cornerTrim = `everycomp:hc/${mod_id}/${woodType}_corner_trim`
            sideTable = `everycomp:hc/${mod_id}/${woodType}_side_table`
            desk = `everycomp:hc/${mod_id}/${woodType}_desk`
            nightstand = `everycomp:hc/${mod_id}/${woodType}_nightstand`
            cupboard = `everycomp:hc/${mod_id}/${woodType}_cupboard`
            drawer = `everycomp:hc/${mod_id}/${woodType}_drawer`
            signPost = `supplementaries:${mod_id}/sign_post_${woodType}`
            banister = `everycomp:tf/${mod_id}/${woodType}_banister`
            chest = `everycomp:q/${mod_id}/${woodType}_chest`
            table = `everycomp:hc/${mod_id}/${woodType}_table`
            hollowLog = `everycomp:q/${mod_id}/hollow_${woodType}_log`
            post = `everycomp:q/${mod_id}/${woodType}_post`
            strippedPost = `everycomp:q/${mod_id}/stripped_${woodType}_post`
            verticalSlab = `everycomp:q/${mod_id}/${woodType}_vertical_slab`
        }


        if (mod_id == "ars_nouveau") {
            chest = "ars_nouveau:archwood_chest"
            //cabinet = "arsdelight:archwood_cabinet"
        }

        if (woodType !== "cork_bamboo") {
            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_log_stripping.json`, {
                "type": "sawmill:woodcutting",
                "count": 3,
                "ingredient": {
                    "item": log
                },
                "result": strippedLog
            })

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_wood_stripping.json`, {
                "type": "sawmill:woodcutting",
                "count": 3,
                "ingredient": {
                    "item": wood
                },
                "result": strippedWood
            })
        }

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_from_log.json`, {
            "type": "sawmill:woodcutting",
            "count": 3,
            "ingredient": {
                "tag": logTag
            },
            "result": plank
        })

        if(woodType=="shimmerwood")
            return;
        
        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_trapdoor_from_log.json`, {
            "type": "sawmill:woodcutting",
            "count": 1,
            "ingredient": {
                "tag": log
            },
            "result": strippedLog
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_trapdoor_from_log.json`, {
            "type": "sawmill:woodcutting",
            "count": 1,
            "ingredient": {
                "tag": wood
            },
            "result": strippedWood
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_trapdoor_from_log.json`, {
            "type": "sawmill:woodcutting",
            "count": 6,
            "ingredient": {
                "tag": logTag
            },
            "result": trapdoor
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_door_from_log.json`, {
            "type": "sawmill:woodcutting",
            "count": 3,
            "ingredient": {
                "tag": logTag
            },
            "result": door
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_pressure_plate_from_log.json`, {
            "type": "sawmill:woodcutting",
            "count": 6,
            "ingredient": {
                "tag": logTag
            },
            "result": pressurePlate
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_fence_from_log.json`, {
            "type": "sawmill:woodcutting",
            "count": 3,
            "ingredient": {
                "tag": logTag
            },
            "result": fence
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_fence_gate_from_log.json`, {
            "type": "sawmill:woodcutting",
            "count": 1,
            "ingredient": {
                "tag": logTag
            },
            "result": fenceGate
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_slab_from_log.json`, {
            "type": "sawmill:woodcutting",
            "count": 6,
            "ingredient": {
                "tag": logTag
            },
            "result": slab
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_stairs_from_log.json`, {
            "type": "sawmill:woodcutting",
            "count": 4,
            "ingredient": {
                "tag": logTag
            },
            "result": stairs
        })

        if (woodType == "cork_bamboo")
            return;
        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_shelf_from_log.json`, {
            "type": "sawmill:woodcutting",
            "count": 1,
            "ingredient": {
                "tag": logTag
            },
            "result": shelf
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_ladder_from_log.json`, {
            "type": "sawmill:woodcutting",
            "count": 5,
            "ingredient": {
                "tag": logTag
            },
            "result": ladder
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_banister_from_log.json`, {
            "type": "sawmill:woodcutting",
            "count": 5,
            "ingredient": {
                "tag": logTag
            },
            "result": banister
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_chair_from_log.json`, {
            "type": "sawmill:woodcutting",
            "count": 3,
            "ingredient": {
                "tag": logTag
            },
            "result": chair
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_bench_from_log.json`, {
            "type": "sawmill:woodcutting",
            "count": 1,
            "ingredient": {
                "tag": logTag
            },
            "result": bench
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_dining_bench_from_log.json`, {
            "type": "sawmill:woodcutting",
            "count": 2,
            "ingredient": {
                "tag": logTag
            },
            "result": diningBench
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_pillar_trim_from_log.json`, {
            "type": "sawmill:woodcutting",
            "count": 6,
            "ingredient": {
                "tag": logTag
            },
            "result": pillarTrim
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_corner_trim_from_log.json`, {
            "type": "sawmill:woodcutting",
            "count": 3,
            "ingredient": {
                "tag": logTag
            },
            "result": cornerTrim
        })

        if (mod_id !== "ars_nouveau") {
            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_sign_from_log.json`, {
                "type": "sawmill:woodcutting",
                "count": 2,
                "ingredient": {
                    "tag": logTag
                },
                "result": sign
            })
        }


        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_sign_post_from_log.json`, {
            "type": "sawmill:woodcutting",
            "count": 4,
            "ingredient": {
                "tag": logTag
            },
            "result": signPost
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_big_shelf_from_log.json`, {
            "type": "sawmill:woodcutting",
            "count": 1,
            "ingredient_count": 2,
            "ingredient": {
                "tag": logTag
            },
            "result": bigShelf
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_side_table_from_log.json`, {
            "type": "sawmill:woodcutting",
            "count": 1,
            "ingredient_count": 2,
            "ingredient": {
                "tag": logTag
            },
            "result": sideTable
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_table_from_log.json`, {
            "type": "sawmill:woodcutting",
            "count": 2,
            "ingredient_count": 1,
            "ingredient": {
                "tag": logTag
            },
            "result": table
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_desk_from_log.json`, {
            "type": "sawmill:woodcutting",
            "count": 2,
            "ingredient_count": 3,
            "ingredient": {
                "tag": logTag
            },
            "result": desk
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_nightstand_from_log.json`, {
            "type": "sawmill:woodcutting",
            "count": 1,
            "ingredient_count": 2,
            "ingredient": {
                "tag": logTag
            },
            "result": nightstand
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_nightstand_from_log.json`, {
            "type": "sawmill:woodcutting",
            "count": 2,
            "ingredient_count": 4,
            "ingredient": {
                "tag": logTag
            },
            "result": nightstand
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_cupboard_from_log.json`, {
            "type": "sawmill:woodcutting",
            "count": 3,
            "ingredient_count": 5,
            "ingredient": {
                "tag": logTag
            },
            "result": cupboard
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_drawer_from_log.json`, {
            "type": "sawmill:woodcutting",
            "count": 2,
            "ingredient_count": 5,
            "ingredient": {
                "tag": logTag
            },
            "result": drawer
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_chest_from_log.json`, {
            "type": "sawmill:woodcutting",
            "count": 2,
            "ingredient_count": 5,
            "ingredient": {
                "tag": logTag
            },
            "result": chest
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${woodType}_hollow_log.json`, {
            "type": "sawmill:woodcutting",
            "count": 1,
            "ingredient": {
                "tag": logTag
            },
            "result": hollowLog
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${woodType}_post.json`, {
            "type": "sawmill:woodcutting",
            "count": 3,
            "ingredient": {
                "tag": logTag
            },
            "result": strippedPost
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/stripped_${woodType}_post.json`, {
            "type": "sawmill:woodcutting",
            "count": 3,
            "ingredient": {
                "tag": logTag
            },
            "result": post
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_vertical_slab_from_log.json`, {
            "type": "sawmill:woodcutting",
            "count": 6,
            "ingredient": {
                "tag": logTag
            },
            "result": verticalSlab
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_trapdoor_from_plank.json`, {
            "type": "sawmill:woodcutting",
            "count": 2,
            "ingredient": {
                "item": plank
            },
            "result": trapdoor
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_door_from_plank.json`, {
            "type": "sawmill:woodcutting",
            "count": 1,
            "ingredient": {
                "item": plank
            },
            "result": door
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_pressure_plate_from_plank.json`, {
            "type": "sawmill:woodcutting",
            "count": 2,
            "ingredient": {
                "item": plank
            },
            "result": pressurePlate
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_fence_from_plank.json`, {
            "type": "sawmill:woodcutting",
            "count": 1,
            "ingredient": {
                "item": plank
            },
            "result": fence
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_fence_gate_from_plank.json`, {
            "type": "sawmill:woodcutting",
            "count": 1,
            "ingredient_count": 3,
            "ingredient": {
                "item": plank
            },
            "result": fenceGate
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_slab_from_plank.json`, {
            "type": "sawmill:woodcutting",
            "count": 2,
            "ingredient": {
                "item": plank
            },
            "result": slab
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_stairs_from_plank.json`, {
            "type": "sawmill:woodcutting",
            "count": 4,
            "ingredient_count": 3,
            "ingredient": {
                "item": plank
            },
            "result": stairs
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_shelf_from_plank.json`, {
            "type": "sawmill:woodcutting",
            "count": 1,
            "ingredient_count": 3,
            "ingredient": {
                "item": plank
            },
            "result": shelf
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_ladder_from_plank.json`, {
            "type": "sawmill:woodcutting",
            "count": 5,
            "ingredient": {
                "item": plank
            },
            "result": ladder
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_banister_from_plank.json`, {
            "type": "sawmill:woodcutting",
            "count": 5,
            "ingredient_count": 3,
            "ingredient": {
                "item": plank
            },
            "result": banister
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_chair_from_plank.json`, {
            "type": "sawmill:woodcutting",
            "count": 1,
            "ingredient": {
                "item": plank
            },
            "result": chair
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_bench_from_plank.json`, {
            "type": "sawmill:woodcutting",
            "count": 1,
            "ingredient_count": 3,
            "ingredient": {
                "item": plank
            },
            "result": bench
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_dining_bench_from_plank.json`, {
            "type": "sawmill:woodcutting",
            "count": 2,
            "ingredient_count": 3,
            "ingredient": {
                "item": plank
            },
            "result": diningBench
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_pillar_trim_from_plank.json`, {
            "type": "sawmill:woodcutting",
            "count": 2,
            "ingredient": {
                "item": plank
            },
            "result": pillarTrim
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_corner_trim_from_plank.json`, {
            "type": "sawmill:woodcutting",
            "count": 1,
            "ingredient": {
                "item": plank
            },
            "result": cornerTrim
        })

        if (mod_id !== "ars_nouveau") {
            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_sign_from_plank.json`, {
                "type": "sawmill:woodcutting",
                "count": 2,
                "ingredient_count": 3,
                "ingredient": {
                    "item": plank
                },
                "result": sign
            })
        }


        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_sign_post_from_plank.json`, {
            "type": "sawmill:woodcutting",
            "count": 4,
            "ingredient_count": 3,
            "ingredient": {
                "item": plank
            },
            "result": signPost
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_big_shelf_from_plank.json`, {
            "type": "sawmill:woodcutting",
            "count": 1,
            "ingredient_count": 6,
            "ingredient": {
                "item": plank
            },
            "result": bigShelf
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_side_table_from_plank.json`, {
            "type": "sawmill:woodcutting",
            "count": 1,
            "ingredient_count": 6,
            "ingredient": {
                "item": plank
            },
            "result": sideTable
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_table_from_plank.json`, {
            "type": "sawmill:woodcutting",
            "count": 2,
            "ingredient_count": 3,
            "ingredient": {
                "item": plank
            },
            "result": table
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_desk_from_plank.json`, {
            "type": "sawmill:woodcutting",
            "count": 2,
            "ingredient_count": 9,
            "ingredient": {
                "item": plank
            },
            "result": desk
        })



        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_nightstand_from_plank.json`, {
            "type": "sawmill:woodcutting",
            "count": 1,
            "ingredient_count": 6,
            "ingredient": {
                "item": plank
            },
            "result": nightstand
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_cupboard_from_plank.json`, {
            "type": "sawmill:woodcutting",
            "count": 1,
            "ingredient_count": 5,
            "ingredient": {
                "item": plank
            },
            "result": cupboard
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_drawer_from_plank.json`, {
            "type": "sawmill:woodcutting",
            "count": 2,
            "ingredient_count": 15,
            "ingredient": {
                "item": plank
            },
            "result": drawer
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_chest_from_plank.json`, {
            "type": "sawmill:woodcutting",
            "count": 2,
            "ingredient_count": 15,
            "ingredient": {
                "item": plank
            },
            "result": chest
        })

        JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_vertical_slab_from_plank.json`, {
            "type": "sawmill:woodcutting",
            "count": 2,
            "ingredient": {
                "item": plank
            },
            "result": verticalSlab
        })




    })

})