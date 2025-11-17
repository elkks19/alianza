import Navbar from "@/components/Navbar";
import { children, ParentComponent } from "solid-js";

interface Props {
	selectedPage: Pages;
}

const MainLayout: ParentComponent<Props> = (props) => {
	const safeChildren = children(() => props.children);

	return (
		<div class="size-full flex flex-col">
			<Navbar selectedPage={props.selectedPage} />

			<div class="grow overflow-y-auto">
				{safeChildren()}
			</div>
		</div>
	)
}

export default MainLayout;
