import { useBlockProps, InspectorControls } from "@wordpress/block-editor";
import { PanelBody, TextControl } from "@wordpress/components";
import "./editor.scss";

import placeholder from "./img/default.png";

export default function Edit({ attributes, setAttributes }) {
	const { count } = attributes;

	return (
		<>
			<InspectorControls>
				<PanelBody title="Settings" initialOpen={true}>
					<TextControl
						label="Amount of games in slider line"
						value={count}
						onChange={(value) =>
							setAttributes({ count: parseInt(value, 10) || 0 })
						}
					/>
				</PanelBody>
			</InspectorControls>

			<div {...useBlockProps()}>
				<img src={placeholder} alt="Placeholder" />
			</div>
		</>
	);
}
