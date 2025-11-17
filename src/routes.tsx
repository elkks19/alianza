import { Route } from "@solidjs/router"

import SignIn from "@/pages/SignIn"
import Index from "@/pages/Index"
import AseguradosIndex from "@/pages/asegurados/Index"
import SegurosIndex from "./pages/seguros/Index"

const Routes = () => {
	return (
		<>
			<Route path="/" component={Index}/>
			<Route path="/sign-in" component={SignIn}/>
			<Route path="/asegurados" component={AseguradosIndex} />
			<Route path="/seguros" component={SegurosIndex} />
		</>
	)
}

export default Routes
