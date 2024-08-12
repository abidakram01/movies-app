<template>
  <div>
    <CookieConsent />
    <InstallPrompt />

    <transition name="slidedown">
      <SearchForm v-if="searchOpen" />
    </transition>

    <Nav />
    <nuxt />
    <Footer />
    <!-- Add the Statcounter code just before the closing </div> tag -->
    <script type="text/javascript">
      var sc_project=13026675; 
      var sc_invisible=1; 
      var sc_security="721041a3"; 
    </script>
    <script type="text/javascript" src="https://www.statcounter.com/counter/counter.js" async></script>
    <noscript>
      <div class="statcounter">
        <a title="Web Analytics" href="https://statcounter.com/" target="_blank">
          <img class="statcounter" src="https://c.statcounter.com/13026675/0/721041a3/1/" alt="Web Analytics" referrerpolicy="no-referrer-when-downgrade">
        </a>
      </div>
    </noscript>
  </div>
</template>

<script>
import { mapState } from 'vuex';
import CookieConsent from '~/components/global/CookieConsent';
import InstallPrompt from '~/components/global/InstallPrompt';
import SearchForm from '~/components/global/SearchForm';
import Nav from '~/components/global/Nav';
import Footer from '~/components/global/Footer';

export default {
  components: {
    CookieConsent,
    InstallPrompt,
    SearchForm,
    Nav,
    Footer,
  },

  computed: {
    ...mapState('search', [
      'searchOpen',
    ]),
  },
};
</script>
