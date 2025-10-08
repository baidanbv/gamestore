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
import { useState } from "@wordpress/element";
import { Button } from "@wordpress/components";

const SlideItem = ({ slide, index, onImageChange, onRemove }) => {
	return (
		<div
			className="slide-item"
			style={{
				marginBottom: "20px",
				borderBottom: "1px solid #ccc",
				paddingBottom: "10px",
			}}
		>
			<div className="slide-item-image">
				<h3 className="slide-item-title">Light image logo #{index + 1}</h3>
				{slide.lightImage && (
					<div className="slide-item-image-wrapper">
						<img src={slide.lightImage} alt={`Slide ${index + 1}`} />
					</div>
				)}
				<MediaPlaceholder
					icon="format-image"
					onSelect={(media) => onImageChange(index, media.url, "lightImage")}
					onSelectURL={(url) => onImageChange(index, url, "lightImage")}
					labels={{
						title: `Slide Light ${index + 1} Image`,
						instructions: "Select a light image for this slide",
					}}
					accept="image/*"
					allowedTypes={["image"]}
					multiple={false}
				/>
			</div>
			<div className="slide-item-image">
				<h3 className="slide-item-title">Dark image logo #{index + 1}</h3>
				{slide.darkImage && (
					<div className="slide-item-image-wrapper">
						<img src={slide.darkImage} alt={`Slide ${index + 1}`} />
					</div>
				)}
				<MediaPlaceholder
					icon="format-image"
					onSelect={(media) => onImageChange(index, media.url, "darkImage")}
					onSelectURL={(url) => onImageChange(index, url, "darkImage")}
					labels={{
						title: `Slide Dark ${index + 1} Image`,
						instructions: "Select a dark image for this slide",
					}}
					accept="image/*"
					allowedTypes={["image"]}
					multiple={false}
				/>
			</div>
			<Button
				className="components-button is-link is-destructive remove-slide"
				onClick={() => onRemove(index)}
			>
				Remove Slide
			</Button>
		</div>
	);
};

export default function Edit({ attributes, setAttributes }) {
	const {
		title,
		description,
		link,
		linkAnchor,
		video,
		image,
		isVideo,
		slides: initialSlides,
	} = attributes;
	const [isVideoUpload, setIsVideoUpload] = useState(isVideo);
	const [slides, setSlides] = useState(initialSlides || []);

	const onSlideChange = (updatedSlide, index) => {
		const updatedSlides = [...slides];
		updatedSlides[index] = updatedSlide;
		setSlides(updatedSlides);
		setAttributes({ slides: updatedSlides });
	};

	const addSlide = () => {
		const newSlide = { lightImage: "", darkImage: "" };
		const updatedSlides = [...slides, newSlide];
		setSlides(updatedSlides);
		setAttributes({ slides: updatedSlides });
	};

	const removeSlide = (index) => {
		const updatedSlides = [...slides];
		updatedSlides.splice(index, 1);
		setSlides(updatedSlides);
		setAttributes({ slides: updatedSlides });
	};

	const handleImageChange = (index, url, imageType) => {
		const updatedSlide = { ...slides[index], [imageType]: url };
		onSlideChange(updatedSlide, index);
	};

	return (
		<>
			<InspectorControls>
				<PanelBody title="Hero Settings" initialOpen={true}>
					<TextControl
						label="Title"
						value={title}
						onChange={(value) => setAttributes({ title: value })}
					/>
					<TextareaControl
						label="Description"
						value={description}
						onChange={(value) => setAttributes({ description: value })}
					/>
					<TextControl
						label="Button URL"
						value={link}
						onChange={(value) => setAttributes({ link: value })}
					/>
					<TextControl
						label="Button Value"
						value={linkAnchor}
						onChange={(value) => setAttributes({ linkAnchor: value })}
					/>
					<ToggleControl
						label="Upload Video"
						checked={isVideoUpload}
						onChange={(value) => {
							setIsVideoUpload(value);
							setAttributes({ isVideo: value, video: "", image: "" });
						}}
					/>
					{isVideoUpload
						? video && (
								<video controls muted>
									<source src={video} type="video/mp4" />
								</video>
						  )
						: image && (
								<img
									src={image}
									alt="Hero Image"
									style={{
										maxHeight: "150px",
										width: "100%",
										objectFit: "cover",
									}}
								/>
						  )}
					<MediaUpload
						onSelect={(media) => {
							if (isVideoUpload) {
								setAttributes({ video: media.url });
							} else {
								setAttributes({ image: media.url });
							}
						}}
						type={isVideoUpload ? ["video"] : ["image"]}
						render={({ open }) => (
							<button
								onClick={open}
								className="components-button is-primary media-upload"
							>
								{isVideoUpload ? "Upload Video" : "Upload Image"}
							</button>
						)}
					/>
				</PanelBody>
				<PanelBody title="Hero Slider">
					{slides.map((slide, index) => (
						<SlideItem
							key={index}
							slide={slide}
							index={index}
							onImageChange={handleImageChange}
							onRemove={removeSlide}
						/>
					))}
					<Button className="components-button is-primary" onClick={addSlide}>
						Add Slide
					</Button>
				</PanelBody>
			</InspectorControls>

			<div {...useBlockProps()}>
				{video && (
					<video
						className="video-bg"
						loop="loop"
						autoplay=""
						muted
						playsinline
						width="100%"
						height="100%"
					>
						<source className="source-element" src={video} type="video/mp4" />
					</video>
				)}
				{image && <img className="image-bg" src={image} alt="Background" />}
				<div className="hero-mask"></div>
					<div className="hero-content wrapper">
						<RichText
							tagName="h1"
							className="hero-title"
							value={title}
							onChange={(value) => setAttributes({ title: value })}
						/>
						<RichText
							tagName="p"
							className="hero-description"
							value={description}
							onChange={(value) => setAttributes({ description: value })}
						/>
						<RichText
							tagName="a"
							className="hero-button gamestore-shadow"
							value={linkAnchor}
							onChange={(value) => setAttributes({ linkAnchor: value })}
						/>
					</div>
					{slides?.length > 0 && (
						<div className="hero-slider ">
							<div className="slider-container wrapper">
								<div className="swiper-wrapper">
									{slides.map((slide, index) => (
										<div className="slide-item swiper-slide" key={index}>
											{slide.lightImage && (
												<img
													src={slide.lightImage}
													alt="logo"
													className="light-logo"
												/>
											)}
											{slide.darkImage && (
												<img
													src={slide.darkImage}
													alt="logo"
													className="dark-logo"
												/>
											)}
										</div>
									))}
								</div>
							</div>
						</div>
					)}
			</div>
		</>
	);
}
