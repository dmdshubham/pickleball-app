import * as React from 'react';
import Svg, {
  Path,
  Defs,
  LinearGradient,
  Stop,
  RadialGradient,
} from 'react-native-svg';

function Fire(props) {
  return (
    <Svg
      width={17}
      height={21}
      viewBox="0 0 17 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M16.496 13.866a.5.5 0 01.004.063c0 3.721-3.686 6.57-7.998 6.57-4.015 0-7.467-2.456-7.946-5.795h0a5.489 5.489 0 01-.056-.777c0-1.716.896-2.902 1.66-3.913.09-.12.178-.237.263-.353l.403.297-.403-.296c.895-1.219 2.053-2.347 3.473-3.72l10.6 7.924zm0 0c-.026-2.232-1.394-4.157-3.399-5.315a.5.5 0 00-.75.405c-.02.378-.13.8-.428 1.197-.115.153-.26.306-.447.455m5.024 3.258l-5.024-3.258m0 0a7.005 7.005 0 00.397-2.289c0-.287-.02-.584-.063-.89v-.001a6.33 6.33 0 00-.537-1.781v-.001A14.442 14.442 0 008.705 1.92c-.404-.427-.76-.754-1.018-.976a9.522 9.522 0 00-.393-.32L7.271.607 7.264.602 7.262.6h0c-.001-.001-.001-.001-.296.403L7.26.599a.5.5 0 00-.685.717l4.896 9.292zM6.577 1.316h0l.01.015.049.068a3.49 3.49 0 01.528 1.319c.142.827.012 1.984-1.268 3.224l.68-4.626z"
        fill="#D9D9D9"
        stroke="#000"
        strokeLinejoin="round"
      />
      <Path
        d="M16 13.93C16 17.28 12.642 20 8.502 20c-3.846 0-7.018-2.345-7.45-5.367A4.989 4.989 0 011 13.927c0-1.72.986-2.83 1.826-3.97.865-1.178 1.991-2.276 3.417-3.656 2.805-2.716.723-5.298.723-5.298s2.387 1.745 3.85 4.856a5.768 5.768 0 01.554 2.46c0 1.942-.95 3.37-.98 3.414 1.918-.659 2.406-1.837 2.457-2.749 1.907 1.101 3.15 2.906 3.15 4.948L16 13.93z"
        fill="url(#paint0_linear_12287_14513)"
      />
      <Path
        d="M9.523 12.196c2.7-3.676.682-7.519-2.557-11.196 0 0 2.086 2.585-.723 5.298-1.426 1.38-2.552 2.479-3.417 3.657C1.986 11.095 1 12.205 1 13.927c0 .237.018.475.051.706C1.484 17.653 4.656 20 8.502 20c.198 0 .396-.009.594-.02-5.369.321-2.283-4.096.427-7.784z"
        fill="url(#paint1_linear_12287_14513)"
        fillOpacity={0.29}
      />
      <Path
        d="M8.16 11.178C10.858 7.502 10.204 4.678 6.965 1c0 0 2.086 2.585-.723 5.298-1.426 1.38-2.552 2.479-3.417 3.657C1.986 11.095 1 12.205 1 13.927c0 .237.018.475.051.706C1.484 17.653 4.656 20 8.502 20c.198 0 .396-.009.594-.02-5.369.321-3.646-5.114-.937-8.802z"
        fill="url(#paint2_linear_12287_14513)"
        fillOpacity={0.65}
      />
      <Path
        d="M2.243 14.633a4.989 4.989 0 01-.051-.706c0-1.719.986-2.829 1.826-3.972.865-1.178 1.99-2.276 3.417-3.657 2.092-2.024.607-3.332-.47-5.298 0 0 2.087 2.585-.722 5.298-1.426 1.38-2.552 2.479-3.417 3.657C1.986 11.095 1 12.205 1 13.927c0 .237.018.475.051.706C1.484 17.653 4.656 20 8.502 20c.198 0 .396-.009.594-.02-2.982 0-6.391-1.677-6.85-5.347h-.003z"
        fill="url(#paint3_linear_12287_14513)"
      />
      <Path
        d="M8.762 19.974c-6.4 0-4.817-5.237-1.626-7.778 1.704-1.357.681-4.41.681-4.41 2.06 2.437 2.646 4.062 2.305 6.5.681-.813.989-1.04 1.022-1.625 3.662 2.357 2.425 7.753-2.382 7.313z"
        fill="url(#paint4_radial_12287_14513)"
      />
      <Path
        d="M8.897 20c-2.646 0-4.64-3.62-1.572-6.537 2.83-2.692.495-5.678.495-5.678 1.114 1.483 2.964 3.755 1.706 7.6 1.258-.384 1.556-1.425 1.573-1.922 3.06 2.953.965 6.536-2.202 6.536z"
        fill="url(#paint5_radial_12287_14513)"
      />
      <Defs>
        <LinearGradient
          id="paint0_linear_12287_14513"
          x1={8.50022}
          y1={1.00256}
          x2={8.50022}
          y2={20.3062}
          gradientUnits="userSpaceOnUse">
          <Stop stopColor="#FF8928" />
          <Stop offset={0.301014} stopColor="#F34705" />
          <Stop offset={0.796837} stopColor="#FBB408" />
          <Stop offset={1} stopColor="#fff" />
        </LinearGradient>
        <LinearGradient
          id="paint1_linear_12287_14513"
          x1={5.22616}
          y1={1}
          x2={5.22616}
          y2={20}
          gradientUnits="userSpaceOnUse">
          <Stop stopColor="#fff" stopOpacity={0.36} />
          <Stop offset={0.447589} stopColor="#FFDC15" />
          <Stop offset={0.814556} stopColor="#FF9204" />
          <Stop offset={1} stopColor="#A70E00" />
        </LinearGradient>
        <LinearGradient
          id="paint2_linear_12287_14513"
          x1={5.22616}
          y1={1}
          x2={5.22616}
          y2={20}
          gradientUnits="userSpaceOnUse">
          <Stop stopColor="#fff" stopOpacity={0.36} />
          <Stop offset={0.447589} stopColor="#FFDC15" />
          <Stop offset={0.814556} stopColor="#FF9204" />
          <Stop offset={1} stopColor="#A70E00" />
        </LinearGradient>
        <LinearGradient
          id="paint3_linear_12287_14513"
          x1={-0.363676}
          y1={2.53225}
          x2={6.14175}
          y2={20.7825}
          gradientUnits="userSpaceOnUse">
          <Stop stopColor="#fff" />
          <Stop offset={0.368974} stopColor="#F7940B" />
          <Stop offset={0.641603} stopColor="#F35E1F" />
          <Stop offset={0.98} stopColor="#B23E00" />
        </LinearGradient>
        <RadialGradient
          id="paint4_radial_12287_14513"
          cx={0}
          cy={0}
          r={1}
          gradientUnits="userSpaceOnUse"
          gradientTransform="matrix(-1.32769 -12.59512 9.13052 -.96248 9.485 19.568)">
          <Stop stopColor="#FFF69F" />
          <Stop offset={0.438658} stopColor="#FFD51E" />
          <Stop offset={0.93} stopColor="#EF6300" />
        </RadialGradient>
        <RadialGradient
          id="paint5_radial_12287_14513"
          cx={0}
          cy={0}
          r={1}
          gradientUnits="userSpaceOnUse"
          gradientTransform="matrix(0 -12.4969 7.8622 0 9.069 22.499)">
          <Stop stopColor="#FFFFFB" />
          <Stop offset={0.295} stopColor="#fff" />
          <Stop offset={0.64} stopColor="#FFE35F" />
          <Stop offset={1} stopColor="#FAAA40" />
        </RadialGradient>
      </Defs>
    </Svg>
  );
}

export default Fire;
