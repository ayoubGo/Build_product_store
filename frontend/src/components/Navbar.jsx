import { Button, Container, Flex , HStack, Text, useColorMode} from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { FaRegPlusSquare } from "react-icons/fa";
import {IoMoon} from "react-icons/io5";
import { LuSun } from "react-icons/lu";


export default function NavBar(){
    const {colorMode, toggleColorMode } = useColorMode();  
    return (
        <Container maxW={"1140px"} px={4}>
            <Flex 
                h={16}
                alignItems={"center"}
                justifyContent={"space-between"}
                flexDir={{}}>

                <Text
                    bgGradient={"linear(to-l, cyan.400, blue.500)"}
                    bgClip='text'
                    fontSize='6xl'
                    fontWeight='extrabold'
                    >
                    <Link to={"/"} >Product Store</Link> 
                </Text>

                <HStack spacing={2} alignItems={"center"}>
                    <Link to={"/create"}></Link>
                    <Button>
                        <FaRegPlusSquare fontSize={20}/>
                    </Button>
                    <Button onClick={toggleColorMode}>
                        {colorMode === "light" ? <IoMoon/> : <LuSun/>}

                    </Button>
                </HStack>
            </Flex>

        </Container>
    )
}