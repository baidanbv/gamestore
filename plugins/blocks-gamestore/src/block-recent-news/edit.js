import {
	useBlockProps,
	InspectorControls,
	MediaPlaceholder,
} from "@wordpress/block-editor";
import {
	PanelBody,
	TextControl,
	TextareaControl,
} from "@wordpress/components";
import "./editor.scss";
import placeholder from './img/default.png';

export default function Edit({ attributes, setAttributes }) {
	const { count, title, desc, image } = attributes;
	return (
		<>
			<InspectorControls>
				<PanelBody title="Settings" initialOpen={true}>
					<TextControl
						label="Title"
						value={title}
						onChange={(value) => setAttributes({ title: value })}
					/>
					<TextareaControl
						label="Description"
						value={desc}
						onChange={(value) => setAttributes({ desc: value })}
					/>
					<TextControl
						type="number"
						label="Number of posts"
						value={count}
						onChange={(value) => setAttributes({ count: value })}
					/>
					{image && (
						<img src={image} alt={title} style={{ width: "100%", objectFit: "cover", height: "150px" }} />
					)}
					<MediaPlaceholder
						icon={"format-image"}
						labels={{ title: "Image", instructions: "Upload an image" }}
						onSelect={(media) =>
							setAttributes({ image: media ? media.url : "" })
						}
						accept="image/*"
						allowedTypes={["image"]}
						multiple={false}
						notices={['Image']}
					/>
				</PanelBody>
			</InspectorControls>

			<div {...useBlockProps()}>
				<img src={placeholder} alt="Placeholder" />
			</div>
		</>
	);
}
