import {
	useBlockProps,
	InspectorControls,
	RichText,
	MediaUpload,
	MediaPlaceholder,
} from "@wordpress/block-editor";
import {
	PanelBody,
	TextControl,
	ToggleControl,
	TextareaControl,
} from "@wordpress/components";
import "./editor.scss";

export default function Edit({ attributes, setAttributes }) {
	const {} = attributes;

	return (
		<>
			<InspectorControls>
				<PanelBody title="Settings" initialOpen={true}></PanelBody>
			</InspectorControls>

			<div {...useBlockProps()}></div>
		</>
	);
}
