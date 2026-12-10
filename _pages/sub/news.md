<span class='anchor' id='-news'></span>

# 📰 News & Updates

{% assign news_by_date = site.data.news | group_by: "date" | sort: "name" | reverse %}
{% assign latest_news = "" | split: "" %}
{% for group in news_by_date limit: 5 %}
  {% assign latest_news = latest_news | concat: group.items %}
{% endfor %}
{% assign visible_news = latest_news | slice: 0, 5 %}
{% assign permanent_news = site.data.news | where: "permanent", true | first %}
{% if permanent_news %}
  {% unless visible_news contains permanent_news %}
    {% assign visible_news = visible_news | slice: 0, 4 | push: permanent_news %}
  {% endunless %}
{% endif %}
<ul class="news-list" role="list">
{% for item in visible_news %}
  <li class="news-entry">
    <div class="news-entry__text">
      <strong><time datetime="{{ item.date }}">{{ item.date | replace: "-", "." }}</time> · {{ item.title | escape }}</strong>
      {{ item.text | markdownify }}
    </div>
    {% if item.image %}
    <a class="news-entry__image" href="{{ item.image.href | escape }}">
      <img src="{{ item.image.src | escape }}" alt="{{ item.image.alt | escape }}" width="{{ item.image.width }}" height="{{ item.image.height }}" style="aspect-ratio: {{ item.image.width }} / {{ item.image.height }}" loading="lazy" decoding="async">
    </a>
    {% endif %}
  </li>
{% endfor %}
</ul>
