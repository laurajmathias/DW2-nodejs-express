// Este middleware será invocado a cada requisição do usuárioem rotas específicas 

function Auth(req, res, next) {
    //Verificando se a sessão do usuário existe
    if(req.session.user != undefined) {
        //Prossiga (next)
        next()
    } else {
    res.render("login", {
        loggedOut: true, 
    }); 
    }
}

export default Auth; 