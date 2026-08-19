#!/bin/bash

# Function to create placeholder image
create_placeholder() {
    local filename=$1
    local width=$2
    local height=$3
    local text=$4
    
    convert -size ${width}x${height} xc:#2563eb \
        -gravity center \
        -pointsize 40 \
        -fill white \
        -annotate +0+0 "$text" \
        "$filename"
}

# Create all placeholder images
create_placeholder "hero-bg.jpg" 1920 1080 "Hero Background"
create_placeholder "about.jpg" 800 600 "About Section"
create_placeholder "about-story.jpg" 800 600 "Our Story"
create_placeholder "project1.jpg" 800 600 "Modern Villa"
create_placeholder "project2.jpg" 800 600 "Corporate Office"
create_placeholder "project3.jpg" 800 600 "Eco House"
create_placeholder "project4.jpg" 800 600 "Luxury Apartment"
create_placeholder "project5.jpg" 800 600 "Boutique Hotel"
create_placeholder "project6.jpg" 800 600 "Garden Design"
create_placeholder "service-residential.jpg" 800 600 "Residential Design"
create_placeholder "service-commercial.jpg" 800 600 "Commercial Design"
create_placeholder "team1.jpg" 600 800 "Architect 1"
create_placeholder "team2.jpg" 600 800 "Architect 2"
create_placeholder "team3.jpg" 600 800 "Designer"
create_placeholder "team4.jpg" 600 800 "Manager"

echo "All placeholder images created!"
