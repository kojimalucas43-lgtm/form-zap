function enviar(){
    const nome = document.getElementById('nome').value 
    const assunto = document.getElementById('email').value 
    const mensagem = `Gostaria de entrar em contato!\n\nNome: ${nome}\nEmail: ${email}`
    const msg = encodeURIComponent(mensagem)
    window.open(`https://wa.me/55ddd*********?text=${msg}`)
}