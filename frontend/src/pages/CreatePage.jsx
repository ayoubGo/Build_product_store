import { Box, Button, Center, Container, Heading, Input, useColorModeValue, VStack ,useToast} from "@chakra-ui/react"
import { useState } from "react"
import { useProductStore } from "../store/product"

export default function CreatePage(){

    const [newProduct ,Setnewproduct] = useState({
        name : "",
        price : "",
        image : ""
    })


    const toast = useToast();
    const {createProduct}= useProductStore()
 
    const handleAddProduct = async () => {
        const{success, message} = await createProduct(newProduct);
        if(!success){
            toast({
                title : "Error",
                description: message,
                status: "error",
                isClosable :true
            });
        }
        else{
            toast({
                title: "Success",
                description: message,
                status: "success",
                isClosable : true
                });
            }
        Setnewproduct({name : "", price: "", image: ""});
    }
    return(

        <Container maxWidth={"container.sm"}> 
            <VStack
            spacing={8}>
                <Heading as={"h1"} size={"2xl"} textAlign={"Center"} mb={8}
                >Create New Product </Heading>

                <Box w={"full"} bg={useColorModeValue("white", "gray.800")}
                p={6} rounded={"lg"} shadow={"md"}>
                    <VStack spacing={4}>
                        <Input
                            placeholder="name" name="name" value={newProduct.name} 
                            onChange={(e) => Setnewproduct({ ...newProduct, name: e.target.value})}
                            />

                        <Input
                            placeholder="price" name="price" value={newProduct.price} 
                            onChange={(e) => Setnewproduct({ ...newProduct, price: e.target.value})}
                        />

                        <Input
                            placeholder="image" name="image" value={newProduct.image} 
                            onChange={(e) => Setnewproduct({ ...newProduct, image: e.target.value})}
                        />

                        <Button colorScheme="blue" onClick={handleAddProduct} w={"full"}>
                            Add Product
                        </Button>
                    </VStack>
                </Box>

            </VStack>
        </Container>
    )
}
