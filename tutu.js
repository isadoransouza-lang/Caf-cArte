function enviar(){

            let name=
            document.getElementById("name").value;

            document.getElementById("message").innerHTML= 
            "Obrigada pela sua reclamação, "+name+" .Em breve entraremos em contato.";

            document.getElementById("name").value = "";
            document.getElementById("e-mail").value = "";
            document.getElementById("reclamacao").value = "";
            


        }

