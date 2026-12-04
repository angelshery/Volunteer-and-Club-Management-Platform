// ===== LOAD STUDENT NAME =====

async function loadStudentName() {

    try {

        const response = await fetch("/api/profile");

        if (!response.ok || response.redirected) {
            throw new Error("Unable to load student profile");
        }

        const profile = await response.json();

        document.getElementById("studentName").textContent =
            profile.fname || "Student";

    } catch (error) {

        console.error(error);

    }
}
// ===== LOAD STUDENT ACTIVITY STATISTICS =====

async function loadStudentStats() {

    try {

        // Retrieve student clubs
        const clubsResponse = await fetch("/api/student/clubs");

        if (!clubsResponse.ok || clubsResponse.redirected) {
            throw new Error("Unable to load clubs");
        }

        const clubs = await clubsResponse.json();

        // Count joined clubs
        const joinedClubs = clubs.filter(function (club) {
            return Number(club.is_member) === 1;
        });

        document.getElementById("clubsJoined").textContent =
            joinedClubs.length;


        // Retrieve registered events
        const eventsResponse = await fetch("/api/student/my-events");

        if (!eventsResponse.ok || eventsResponse.redirected) {
            throw new Error("Unable to load events");
        }

        const events = await eventsResponse.json();

        // Total registered events
        document.getElementById("registeredEvents").textContent =
            events.length;


        // Count attended events
        const attendedEvents = events.filter(function (event) {
            return event.status === "attended";
        });

        document.getElementById("eventsAttended").textContent =
            attendedEvents.length;


        // Calculate verified volunteer hours
        const totalVerifiedHours = events.reduce(function (total, event) {

            if (Number(event.verified) === 1 &&
                event.status === "attended") {

                return total + Number(event.hours_claimed || 0);
            }

            return total;

        }, 0);

        document.getElementById("volunteerHours").textContent =
            totalVerifiedHours;

    } catch (error) {

        console.error(error);

    }
}
// ===== PERSONALIZED CLUB RECOMMENDATIONS =====

async function loadRecommendedClubs() {

    const container = document.getElementById("recommendedClubsList");

    const message = document.getElementById("recommendedClubsMessage");

    try {

        message.textContent = "Loading recommendations...";

        const response = await fetch(
            "/api/student/recommended-clubs"
        );

        if (!response.ok || response.redirected) {
            throw new Error("Unable to load recommendations");
        }

        const clubs = await response.json();

        container.innerHTML = "";

        message.textContent = "";

        if (clubs.length === 0) {

            message.textContent =
                "No matching clubs found. Update your profile interests and skills to discover more clubs.";

            return;
        }

        clubs.forEach(club => {

            const card = document.createElement("div");
            card.className = "recommendation-card";

            if (club.image_url) {
                const image = document.createElement("img");
                image.src = club.image_url;
                image.alt = club.name;
                image.className = "card-image";

                card.appendChild(image);
            }

            // Club name
            const name = document.createElement("h3");
            name.textContent = club.name;

            // Club category
            const category = document.createElement("span");
            category.className = "recommendation-category";
            category.textContent = club.category;

            // Club description
            const description = document.createElement("p");
            description.textContent = club.description;

            // Recommendation reasons
            const reasons = document.createElement("div");
            reasons.className = "recommendation-reasons";

            club.reasons.forEach(reason => {

                const item = document.createElement("span");

                item.className = "match-tag";
                item.textContent = reason;

                reasons.appendChild(item);

            });

            // Browse clubs link
            const link = document.createElement("a");

            link.href = "/clubs.html";
            link.className = "recommendation-btn";
            link.textContent = "Explore Clubs";

            // Add elements to card
            card.appendChild(name);
            card.appendChild(category);
            card.appendChild(description);
            card.appendChild(reasons);
            card.appendChild(link);

            container.appendChild(card);

        });

    } catch (error) {

        console.error(error);

        message.textContent =
            "Unable to load club recommendations.";

    }

}

document.addEventListener(
    "DOMContentLoaded",
    loadRecommendedClubs
);


// ===== PERSONALIZED VOLUNTEER RECOMMENDATIONS =====

async function loadRecommendedOpportunities() {

    const container = document.getElementById(
        "recommendedOpportunitiesList"
    );

    const message = document.getElementById(
        "recommendedOpportunitiesMessage"
    );

    try {

        message.textContent = "Loading recommendations...";

        const response = await fetch(
            "/api/student/recommended-opportunities"
        );

        if (!response.ok || response.redirected) {
            throw new Error("Unable to load recommendations");
        }

        const opportunities = await response.json();

        container.innerHTML = "";
        message.textContent = "";

        if (opportunities.length === 0) {

            message.textContent =
                "No matching opportunities found. Update your profile or check back later.";

            return;
        }

        opportunities.forEach(event => {

            const card = document.createElement("div");
            card.className = "recommendation-card";

            if (event.image_url) {
                const image = document.createElement("img");
                image.src = event.image_url;
                image.alt = event.title;
                image.className = "card-image";

                card.appendChild(image);
            }

            // Opportunity title
            const title = document.createElement("h3");
            title.textContent = event.title;

            // Organizing club
            const club = document.createElement("span");
            club.className = "recommendation-category";
            club.textContent = event.club_name;

            // Description
            const description = document.createElement("p");
            description.textContent = event.description;

            // Event details
            const details = document.createElement("div");
            details.className = "recommendation-details";

            const date = document.createElement("p");
            date.textContent = "📅 " +
                new Date(event.event_date).toLocaleString();

            const location = document.createElement("p");
            location.textContent = "📍 " + event.location;

            const hours = document.createElement("p");
            hours.textContent = "⏱️ " + event.hours +
                " volunteer hours";

            const spots = document.createElement("p");
            spots.textContent = "👥 " + event.available_spots +
                " spots available";

            details.appendChild(date);
            details.appendChild(location);
            details.appendChild(hours);
            details.appendChild(spots);

            // Recommendation reasons
            const reasons = document.createElement("div");
            reasons.className = "recommendation-reasons";

            event.reasons.forEach(reason => {

                const item = document.createElement("span");

                item.className = "match-tag";
                item.textContent = reason;

                reasons.appendChild(item);

            });

            // Explore opportunities button
            const link = document.createElement("a");

            link.href = "/opportunities.html";
            link.className = "recommendation-btn";
            link.textContent = "Explore Opportunities";

            // Add elements to card
            card.appendChild(title);
            card.appendChild(club);
            card.appendChild(description);
            card.appendChild(details);
            card.appendChild(reasons);
            card.appendChild(link);

            container.appendChild(card);

        });

    } catch (error) {

        console.error(error);

        message.textContent =
            "Unable to load volunteer recommendations.";

    }

}

document.addEventListener("DOMContentLoaded",loadRecommendedOpportunities);

// Load student dashboard information
document.addEventListener("DOMContentLoaded", function () {

    loadStudentName();
    loadStudentStats();

});