<span class='anchor' id='-news'></span>

# 📰 News & Updates

{% assign latest_news = site.data.news | sort: "date" | reverse %}
{% for item in latest_news limit: 4 %}
- **{{ item.date | replace: "-", "." }} · {{ item.title }}** — {{ item.text }}
{% endfor %}
