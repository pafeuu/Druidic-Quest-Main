ServerEvents.recipes(event=>{
    if (generateNewDataFiles==false)
        return;

    Ingredient.of("#minecraft:planks").itemIds.forEach(plank=>{

        let split = plank.split(":")
        let mod_id = split[0]
        let itemName = split[1]
        let logTag = plank.replace("planks","logs")
        let log = plank.replace("planks","log")
        let strippedLog = plank.replace("planks","stripped_log")
        let wood = plank.replace("planks","wood")
        let strippedWood = plank.replace("planks","stripped_wood")
        let slab = plank.replace("_planks", "_slab")
        let pressurePlate = plank.replace("_planks", "_pressure_plate")
        let stairs = plank.replace("_planks", "_stairs")
        let trapdoor = plank.replace("_planks", "_trapdoor")
        let door = plank.replace("_planks", "_door")
        
        if (mod_id=="everycomp")
           return;

        if (mod_id=="botania")
           return;
        
        if (itemName.startsWith("vertical"))
            return;
        

        if(mod_id=="quark"){
            
            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_from_log.json`,{
                "type": "minecraft:stonecutting",
                "count": 3,
                "ingredient": {
                    "tag": logTag
                },
                "result": plank
            })

            /*JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/${itemName}`.replace("planks","slab")+".json",{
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
                    "item": plank+"_slab",
                    "count": 4
                }
            }
            )

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/${itemName}`.replace("planks","stairs")+".json",{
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
                    "item": plank+"_stairs",
                    "count": 4
                }
            }
            )
            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/${itemName}`.replace("planks","pressure_plate")+`.json`,{
                "type": "minecraft:crafting_shapeless",
                "ingredients": [
                    {
                    "item": plank+"_slab"
                    }
                ],
                "result": {
                    "item": pressurePlate,
                    "count": 1
                }
            })

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/${itemName}`.replace("planks","door")+".json",{
                "type": "minecraft:crafting_shaped",
                "pattern": [
                    "##",
                    "##",
                    "##"
                ],
                "key": {
                    "#": {
                    "item": plank+"_slab"
                    }
                },
                "result": {
                    "item": door,
                    "count": 3
                }
            }
            )

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/${itemName}`.replace("planks","trapdoor")+".json",{
                "type": "minecraft:crafting_shaped",
                "pattern": [
                    "###",
                    "###"
                ],
                "key": {
                    "#": {
                    "item": plank+"_slab"
                    }
                },
                "result": {
                    "item": trapdoor,
                    "count": 6
                }
            }
            )

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/conversion/${itemName}`.replace("planks","pressure_plate")+`.json`,{
                "type": "minecraft:crafting_shapeless",
                "ingredients": [
                    {
                    "item": pressurePlate
                    }
                ],
                "result": {
                    "item": plank+"_slab",
                    "count": 1
                }
            })

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/conversion/${itemName}`.replace("planks","door")+`.json`,{
                "type": "minecraft:crafting_shapeless",
                "ingredients": [
                    {
                    "item": door
                    }
                ],
                "result": {
                    "item": plank+"_slab",
                    "count": 2
                }
            })

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/conversion/${itemName}`.replace("planks","trapdoor")+`.json`,{
                "type": "minecraft:crafting_shapeless",
                "ingredients": [
                    {
                    "item": trapdoor
                    }
                ],
                "result": {
                    "item": plank+"_slab",
                    "count": 1
                }
            })*/
        }
        else{

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/woodcutting/recipes/${itemName}_from_log.json`,{
                "type": "minecraft:stonecutting",
                "count": 3,
                "ingredient": {
                    "tag": logTag
                },
                "result": plank
            })

            /*
            JsonIO.write(`kubejs/data/${mod_id}/recipes/${itemName}`.replace("planks","stairs")+".json",{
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
            })

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/${itemName}`.replace("planks","pressure_plate")+`.json`,{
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

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/${itemName}`.replace("planks","door")+".json",{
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

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/${itemName}`.replace("planks","trapdoor")+".json",{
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

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/conversion/${itemName}`.replace("planks","pressure_plate")+`.json`,{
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

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/conversion/${itemName}`.replace("planks","door")+`.json`,{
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

            JsonIO.write(`config/paxi/datapacks/dq_datagen_block_recipes/data/${mod_id}/recipes/conversion/${itemName}`.replace("planks","trapdoor")+`.json`,{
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
            })*/
        }

    })

})