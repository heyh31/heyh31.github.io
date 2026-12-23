---
layout: about
title: About
permalink: /
subtitle: M.S. student at Nanjing University
images:
  lightbox2: true

profile:
  align: right
  image: prof_pic.jpg
  image_circular: false
  more_info: >
    <p>Suzhou, China</p>

selected_papers: false # Render the list below with a custom heading.
social: true

announcements:
  enabled: false # enable after adding personal news items
  scrollable: true
  limit: 5

latest_posts:
  enabled: false # enable after adding personal blog posts
  scrollable: true
  limit: 3
---

## About me

I am currently a master's student at the [School of Intelligence Science and Technology, Nanjing University](https://is.nju.edu.cn/main.htm). I received my B.Sc. degree from the [School of Software Engineering, Beijing Jiaotong University](http://sse.bjtu.edu.cn/cms/).

My research interests are low-level vision and computational photography.

I enjoy photography [↗]({{ '/gallery/' | relative_url }}) and listening to J-pop(like あいみょん and 乃木坂46). I am also a fan of Lionel Messi and FC Barcelona.

## Education

- **M.S. in School of Intelligence Science and Technology, Nanjing University**

  Sep. 2025 – present

- **B.E. in School of Software Engineering, Beijing Jiaotong University**

  Sep. 2021 – Jun. 2025

## Internship

- **Samsung, Beijing**
  - Mar. 2025 – Jun. 2025

- **Megvii, Beijing**
  - Oct. 2024 – Jan. 2025

<h2><a href="{{ '/publications/' | relative_url }}" style="color: inherit">Research</a></h2>

{% include selected_papers.liquid %}

## Projects

<div style="display: flex; align-items: center; gap: 0.85rem; margin-bottom: 1rem;">
  <img src="{{ '/assets/img/projects/colorfm-lr-icon.png' | relative_url }}" width="52" height="52" alt="" loading="lazy">
  <div>
    <strong><a href="https://github.com/heyh31/ColorFM_Lightroom">ColorFM-LR</a></strong> is a Lightroom plug-in that uses ColorFM to transfer colors from a reference photo. Adjust the strength and preview the result before applying it.
  </div>
</div>

<figure>
  <a href="{{ '/assets/img/projects/colorfm-lr.png' | relative_url }}" data-lightbox="colorfm-lr" data-title="Original · ColorFM result · Reference">
    <img
      src="{{ '/assets/img/projects/colorfm-lr.png' | relative_url }}"
      alt="ColorFM-LR gives a street photo the soft green tones of a sunlit reference image."
      width="1600"
      height="955"
      style="display: block; width: 100%; height: auto; border-radius: 8px;"
      loading="lazy"
      decoding="async"
    >
  </a>
  <figcaption style="text-align: center; margin-top: 0.5rem; font-size: 0.9rem;">
    Original · ColorFM result · Reference
  </figcaption>
</figure>

<!--
The previous hand-written publication list is retained here as a reference.
Publications are now rendered from _bibliography/papers.bib so that the
template can display preview images consistently.

## Publications

- ColorFM: An Optimization-to-Learning Framework for Color Transfer via Flow Matching
- Dual Attention Enhanced Transformer for Image Defocus Deblurring
-->
